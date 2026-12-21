import nodemailer, { type Transporter } from "nodemailer";
import {
  renderInquiryAdminEmail,
  renderInquiryConfirmationEmail,
  type InquiryConfirmationTemplateData,
} from "@/lib/email-templates";

export interface MailerConfig {
  host?: string;
  service?: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  fromEmail: string;
  fromName?: string;
  receiverEmail: string;
  sendConfirmation: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var _nodemailerTransporter:
    | { key: string; transporter: Transporter }
    | undefined;
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function getMailerConfig(fallbackReceiverEmail?: string): MailerConfig {
  const host = process.env.SMTP_HOST?.trim();
  const service = process.env.SMTP_SERVICE?.trim();
  const rawPort = process.env.SMTP_PORT?.trim();
  const port = rawPort ? Number.parseInt(rawPort, 10) : 587;
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE.toLowerCase() === "true"
      : port === 465;
  const user = process.env.SMTP_USER?.trim() ?? "";
  const isGmail =
    service?.toLowerCase() === "gmail" ||
    host?.toLowerCase().includes("gmail") === true;
  // Gmail App Passwords are often pasted in space-separated groups of 4.
  const rawPass = process.env.SMTP_PASS?.trim() ?? "";
  const pass = isGmail ? rawPass.replace(/\s+/g, "") : rawPass;
  let fromEmail = process.env.SMTP_FROM_EMAIL?.trim() || user;
  if (isGmail && fromEmail !== user) {
    // Gmail only allows sending as the authenticated account (or a verified
    // alias); any other From is rejected, so fall back to SMTP_USER.
    console.warn(
      `SMTP_FROM_EMAIL (${fromEmail}) does not match SMTP_USER for Gmail; ` +
        `falling back to ${user} as the From address.`,
    );
    fromEmail = user;
  }
  const fromName = process.env.SMTP_FROM_NAME?.trim() || undefined;
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() ||
    fallbackReceiverEmail?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    user;
  const sendConfirmation =
    process.env.SEND_CONFIRMATION_EMAIL?.toLowerCase() !== "false";

  if ((!host && !service) || !user || !pass) {
    throw new Error(
      "Email service is not configured. Set SMTP_HOST (or SMTP_SERVICE), SMTP_USER, and SMTP_PASS in environment variables.",
    );
  }

  if (Number.isNaN(port) || port <= 0) {
    throw new Error("Invalid SMTP_PORT configuration.");
  }

  if (!receiverEmail) {
    throw new Error(
      "No recipient email configured. Set CONTACT_RECEIVER_EMAIL or ADMIN_EMAIL.",
    );
  }

  return {
    host,
    service,
    port,
    secure,
    user,
    pass,
    fromEmail,
    fromName,
    receiverEmail,
    sendConfirmation,
  };
}

// Cache the Nodemailer transporter globally keyed by config hash to reuse SMTP connections while invalidating if env settings change.
function getTransporter(config: MailerConfig): Transporter {
  const key = JSON.stringify({
    host: config.host,
    service: config.service,
    port: config.port,
    secure: config.secure,
    user: config.user,
    pass: config.pass,
  });

  if (global._nodemailerTransporter?.key === key) {
    return global._nodemailerTransporter.transporter;
  }

  const transporter = nodemailer.createTransport({
    ...(config.service ? { service: config.service } : { host: config.host }),
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  global._nodemailerTransporter = { key, transporter };
  return transporter;
}

export interface SendInquiryEmailsResult {
  adminMessageId: string;
  confirmationSent: boolean;
  confirmationMessageId?: string;
}

export async function sendInquiryEmails(
  data: InquiryConfirmationTemplateData,
): Promise<SendInquiryEmailsResult> {
  const config = getMailerConfig(data.agencyEmail);
  const transporter = getTransporter(config);

  const safeBrand = sanitizeHeaderValue(data.brandName);
  const safeSenderName = sanitizeHeaderValue(data.name);
  const safeSenderEmail = sanitizeHeaderValue(data.email);
  const safeService = sanitizeHeaderValue(data.service);
  const fromAddress = {
    name: config.fromName || safeBrand,
    address: config.fromEmail,
  };

  const adminEmail = await renderInquiryAdminEmail(data);
  const adminInfo = await transporter.sendMail({
    from: fromAddress,
    to: config.receiverEmail,
    replyTo: {
      name: safeSenderName,
      address: safeSenderEmail,
    },
    subject: `[${safeBrand}] New Inquiry from ${safeSenderName}${
      safeService && safeService !== "Not specified" ? ` — ${safeService}` : ""
    }`,
    html: adminEmail.html,
    text: adminEmail.text,
  });

  let confirmationSent = false;
  let confirmationMessageId: string | undefined;

  if (config.sendConfirmation) {
    try {
      const confirmationEmail = await renderInquiryConfirmationEmail(data);
      const confirmationInfo = await transporter.sendMail({
        from: fromAddress,
        to: {
          name: safeSenderName,
          address: safeSenderEmail,
        },
        replyTo: config.receiverEmail,
        subject: `We received your enquiry — ${safeBrand}`,
        html: confirmationEmail.html,
        text: confirmationEmail.text,
      });
      confirmationSent = true;
      confirmationMessageId = confirmationInfo.messageId;
    } catch (confirmationError) {
      // Do not fail the user's submission if the internal admin notification already succeeded.
      console.error("Failed to send client confirmation email:", confirmationError);
    }
  }

  return {
    adminMessageId: adminInfo.messageId,
    confirmationSent,
    confirmationMessageId,
  };
}
