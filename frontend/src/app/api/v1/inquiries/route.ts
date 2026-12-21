import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/config/site";
import { handleOptions, jsonResponse } from "@/lib/api-utils";
import { sendInquiryEmails } from "@/lib/mailer";
import { getDatabase } from "@/lib/mongodb";

const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(100, "Please keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(254, "Email address is too long."),
  service: z.string().trim().max(100).optional(),
  budget: z.string().trim().max(100).optional(),
  timeline: z.string().trim().max(100).optional(),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more (at least 20 characters).")
    .max(3000, "Please keep your message under 3,000 characters."),
  privacyAccepted: z.literal(true, {
    error: "Please accept the privacy notice to continue.",
  }),
  source: z.string().trim().max(60).optional(),
  website: z.string().max(200).optional(),
});

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recentTimestamps = (rateLimitStore.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recentTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recentTimestamps);
    return true;
  }

  recentTimestamps.push(now);
  rateLimitStore.set(ip, recentTimestamps);

  // Prune stale IP buckets occasionally to keep memory bounded
  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const valid = timestamps.filter((ts) => ts > windowStart);
      if (valid.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, valid);
      }
    }
  }

  return false;
}

function formatSubmittedAt(date: Date): string {
  return `${new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(date)} UTC`;
}

export async function OPTIONS(request: NextRequest) {
  return handleOptions(request);
}

/**
 * POST /api/v1/inquiries
 * Validates contact form submissions, persists them in MongoDB, and sends
 * EJS-rendered HTML + plain-text emails via Nodemailer.
 */
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");

  try {
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return jsonResponse(
        {
          success: false,
          message:
            "Too many enquiries sent in a short time. Please wait a few minutes and try again.",
        },
        429,
        origin,
      );
    }

    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return jsonResponse({ success: false, message: "Invalid JSON request body." }, 400, origin);
    }

    const parsed = inquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return jsonResponse(
        {
          success: false,
          message: firstIssue?.message || "Please check your form details and try again.",
          errors: parsed.error.issues.map((issue) => ({
            field: issue.path[0] ?? "form",
            message: issue.message,
          })),
        },
        400,
        origin,
      );
    }

    const data = parsed.data;

    // Silent honeypot check for automated spam bots
    if (data.website && data.website.trim().length > 0) {
      return jsonResponse(
        {
          success: true,
          message: "Thanks for reaching out. Your note is on its way, and we’ll be in touch soon.",
        },
        200,
        origin,
      );
    }

    const now = new Date();
    const inquiryId = `INQ-${randomUUID().slice(0, 8).toUpperCase()}`;

    let brandName: string = siteConfig.name;
    let agencyEmail: string = siteConfig.email;
    let agencyPhone: string = siteConfig.phone;
    let agencyLocation: string = siteConfig.location;
    let db: Awaited<ReturnType<typeof getDatabase>> | null = null;

    try {
      db = await getDatabase();
      const customization = await db
        .collection("site_settings")
        .findOne({ _id: "customization" } as never);

      if (customization) {
        if (typeof customization.brandName === "string" && customization.brandName.trim()) {
          brandName = customization.brandName.trim();
        }
        if (typeof customization.email === "string" && customization.email.trim()) {
          agencyEmail = customization.email.trim();
        }
        if (typeof customization.phone === "string" && customization.phone.trim()) {
          agencyPhone = customization.phone.trim();
        }
        if (typeof customization.location === "string" && customization.location.trim()) {
          agencyLocation = customization.location.trim();
        }
      }
    } catch (dbError) {
      console.warn("Could not connect to MongoDB for inquiry context:", dbError);
      db = null;
    }

    const serviceLabel = data.service || "Not specified";
    const budgetLabel = data.budget || "Not specified";
    const timelineLabel = data.timeline || "Not specified";
    const sourceLabel = data.source || "contact-page";

    if (db) {
      try {
        await db.collection("inquiries").insertOne({
          inquiryId,
          name: data.name,
          email: data.email,
          service: serviceLabel,
          budget: budgetLabel,
          timeline: timelineLabel,
          message: data.message,
          privacyAccepted: data.privacyAccepted,
          source: sourceLabel,
          status: "NEW",
          emailSent: false,
          confirmationSent: false,
          createdAt: now,
        });
      } catch (insertError) {
        console.warn("Could not save inquiry to MongoDB:", insertError);
      }
    }

    const emailResult = await sendInquiryEmails({
      brandName,
      siteUrl: siteConfig.url,
      inquiryId,
      submittedAt: formatSubmittedAt(now),
      name: data.name,
      email: data.email,
      service: serviceLabel,
      budget: budgetLabel,
      timeline: timelineLabel,
      source: sourceLabel,
      message: data.message,
      agencyEmail,
      agencyPhone,
      agencyLocation,
    });

    if (db) {
      try {
        await db.collection("inquiries").updateOne(
          { inquiryId },
          {
            $set: {
              emailSent: true,
              adminMessageId: emailResult.adminMessageId,
              confirmationSent: emailResult.confirmationSent,
              confirmationMessageId: emailResult.confirmationMessageId ?? null,
              updatedAt: new Date(),
            },
          },
        );
      } catch (updateError) {
        console.warn("Could not update inquiry email status in MongoDB:", updateError);
      }
    }

    return jsonResponse(
      {
        success: true,
        message: "Thanks for reaching out. Your note is on its way, and we’ll be in touch soon.",
        data: {
          id: inquiryId,
          confirmationSent: emailResult.confirmationSent,
        },
      },
      201,
      origin,
    );
  } catch (error) {
    console.error("Error processing contact inquiry:", error);

    const smtpError = error as Error & { code?: string; responseCode?: number };
    const isAuthenticationError = smtpError.code === "EAUTH" || smtpError.responseCode === 535;
    const isConnectionError =
      smtpError.code === "ECONNECTION" ||
      smtpError.code === "ETIMEDOUT" ||
      smtpError.code === "ESOCKET";
    const errorMessage = error instanceof Error ? error.message : "";
    const isConfigError =
      errorMessage.includes("Email service is not configured") ||
      errorMessage.includes("No recipient email configured") ||
      errorMessage.includes("Invalid SMTP_PORT");

    const message = isAuthenticationError
      ? "Gmail rejected the SMTP credentials. Check SMTP_USER and set SMTP_PASS to a valid Google App Password."
      : isConnectionError
        ? "Could not connect to the SMTP server. Check the SMTP host, port, and server network access."
        : isConfigError
          ? "The email service is missing required SMTP settings on the server."
          : "We couldn’t send your message just now. Please try again in a moment.";

    return jsonResponse(
      {
        success: false,
        message,
      },
      isConfigError || isAuthenticationError || isConnectionError ? 503 : 502,
      origin,
    );
  }
}
