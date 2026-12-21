import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import ejs from "ejs";

export interface InquiryEmailTemplateData {
  brandName: string;
  siteUrl: string;
  inquiryId: string;
  submittedAt: string;
  name: string;
  email: string;
  service: string;
  budget: string;
  timeline: string;
  source: string;
  message: string;
}

export interface InquiryConfirmationTemplateData extends InquiryEmailTemplateData {
  agencyEmail: string;
  agencyPhone: string;
  agencyLocation: string;
}

const templateCache = new Map<string, ejs.TemplateFunction>();

// Probe both workspace root and 'frontend/' subfolder so EJS templates resolve regardless of where Next.js sets process.cwd().
function resolveTemplatePath(templateFileName: string): string {
  const candidates = [
    path.join(process.cwd(), "src", "emails", templateFileName),
    path.join(process.cwd(), "frontend", "src", "emails", templateFileName),
  ];

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(`Email template not found: ${templateFileName}`);
}

async function renderEjsTemplate<T extends object>(
  templateFileName: string,
  data: T,
): Promise<string> {
  const templatePath = resolveTemplatePath(templateFileName);
  const useCache = process.env.NODE_ENV === "production";

  if (useCache) {
    const cached = templateCache.get(templatePath);
    if (cached) {
      return cached(data);
    }
  }

  const source = await readFile(templatePath, "utf8");
  const compiled = ejs.compile(source, {
    filename: templatePath,
    rmWhitespace: false,
  });

  if (useCache) {
    templateCache.set(templatePath, compiled);
  }

  return compiled(data);
}

export async function renderInquiryAdminEmail(
  data: InquiryEmailTemplateData,
): Promise<{ html: string; text: string }> {
  const html = await renderEjsTemplate("inquiry-admin.ejs", data);
  const text = [
    `NEW PROJECT INQUIRY — ${data.brandName}`,
    `Reference: ${data.inquiryId}`,
    `Submitted: ${data.submittedAt} (${data.source})`,
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Service: ${data.service}`,
    `Budget: ${data.budget}`,
    `Timeline: ${data.timeline}`,
    "",
    "Message:",
    data.message,
    "",
    `---`,
    `Reply directly to ${data.email}`,
  ].join("\n");

  return { html, text };
}

export async function renderInquiryConfirmationEmail(
  data: InquiryConfirmationTemplateData,
): Promise<{ html: string; text: string }> {
  const html = await renderEjsTemplate("inquiry-confirmation.ejs", data);
  const contactLines = [
    data.agencyEmail ? `Email: ${data.agencyEmail}` : null,
    data.agencyPhone ? `Phone: ${data.agencyPhone}` : null,
    data.agencyLocation ? `Studio: ${data.agencyLocation}` : null,
    `Website: ${data.siteUrl}`,
  ].filter(Boolean);

  const text = [
    `Hi ${data.name},`,
    "",
    `Thanks for reaching out to ${data.brandName}. We have received your project enquiry (Ref: ${data.inquiryId}) and will get back to you within two working days.`,
    "",
    "Summary of your enquiry:",
    `- Service: ${data.service}`,
    `- Budget: ${data.budget}`,
    `- Timeline: ${data.timeline}`,
    `- Submitted: ${data.submittedAt}`,
    "",
    "Your message:",
    data.message,
    "",
    "---",
    data.brandName,
    ...contactLines,
  ].join("\n");

  return { html, text };
}
