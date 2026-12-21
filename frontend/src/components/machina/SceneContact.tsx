"use client";

import React, { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  LoaderCircle,
  Mail,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import type { SiteSettings } from "@/types/content";

const contactSchema = z.object({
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
    .min(20, "Tell us a little more about your project (at least 20 characters).")
    .max(3000, "Please keep your message under 3,000 characters."),
  privacyAccepted: z.literal(true, {
    error: "Please accept the privacy notice to continue.",
  }),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

const SERVICE_OPTIONS = [
  "Website Design & Build",
  "Web & Mobile App",
  "Technical & Growth SEO",
  "Full Digital Stack",
] as const;

const BUDGET_OPTIONS = ["$2k – $5k", "$5k – $10k", "$10k – $25k", "$25k+"] as const;

const TIMELINE_OPTIONS = ["ASAP", "Within 1–2 months", "Flexible"] as const;

export function SceneContact({ settings }: { settings: SiteSettings }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const [selectedService, setSelectedService] = useState<string>(SERVICE_OPTIONS[0]);
  const [selectedBudget, setSelectedBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [messageLength, setMessageLength] = useState(0);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    id?: string;
    message: string;
  } | null>(null);
  const [serverError, setServerError] = useState<string>("");
  const contactEmail = settings.email;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !section.isConnected) return;

      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-contact-left]",
          { x: -32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 80%", once: true },
          },
        );
        gsap.fromTo(
          "[data-contact-card]",
          { x: 32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            delay: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: { trigger: section, start: "top 80%", once: true },
          },
        );
      }, section);

      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!contactEmail) {
      toast.info("Email contact details have not been configured yet.");
      return;
    }
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.info(`Reach us at ${contactEmail}`);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError("");

    const formData = new FormData(event.currentTarget);
    const raw = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      service: selectedService,
      budget: selectedBudget,
      timeline: selectedTimeline,
      message: String(formData.get("message") ?? ""),
      privacyAccepted: formData.get("privacyAccepted") === "on",
    };

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof FieldErrors;
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      toast.error("Please check the highlighted fields.");
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/v1/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          source: "machinafusion-landing",
          website: String(formData.get("website") ?? ""),
        }),
      });

      const body = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        data?: { id?: string };
      } | null;

      if (!response.ok || !body?.success) {
        const msg =
          body?.message || "We could not send your inquiry right now. Please try again shortly.";
        setServerError(msg);
        toast.error(msg);
        return;
      }

      setSubmittedResult({
        id: body.data?.id,
        message:
          body.message ||
          "Thanks for reaching out. Your inquiry has been received and we’ll respond shortly.",
      });
      setMessageLength(0);
      formRef.current?.reset();
      toast.success("Inquiry sent successfully!");
    } catch {
      const fallback = "Network error while sending inquiry. Please try again shortly.";
      setServerError(fallback);
      toast.error(fallback);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      data-contact-section
      className="relative overflow-hidden bg-[#F7F7F8] px-4 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
    >
      {/* Subtle Radial Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/4 h-[440px] w-[440px] -translate-y-1/2 rounded-full bg-[#DCE6FA]/60 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Agency Positioning & Direct Contact Channels */}
        <div data-contact-left className="mf-gpu flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="mf-font-mono mb-3 flex items-center gap-2 text-[11px] tracking-[0.14em] text-[#6B7280] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0B0C0E]" />
              07 // CONTACT US
            </p>
            <h2 className="text-[clamp(2.1rem,4.6vw,3.9rem)] leading-[1.02] font-semibold tracking-[-0.048em] text-[#0B0C0E]">
              Let’s build your next{" "}
              <span className="font-normal text-[#6B7280]">digital launch.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-[1.65] text-[#6B7280]">
              Whether you need an editorial marketing website, a custom Education or Fintech web
              application, or a technical SEO growth sprint—tell us where you’re headed.
            </p>

            {/* Quick Status & Response SLA Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0B0C0E]/10 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#0B0C0E]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for new projects
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B0C0E]/10 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#6B7280]">
                <Clock className="h-3.5 w-3.5 text-[#0B0C0E]" />
                Reply within 24h
              </span>
            </div>
          </div>

          {/* Direct Contact Details Card */}
          <div className="mt-10 space-y-3 rounded-3xl border border-[#0B0C0E]/[0.08] bg-white p-6 shadow-[0_12px_36px_-20px_rgba(11,12,14,0.1)]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F7F8] text-[#0B0C0E]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="mf-font-mono text-[10px] tracking-[0.12em] text-[#6B7280] uppercase">
                    Direct Email
                  </p>
                  {contactEmail ? (
                    <a
                      href={`mailto:${contactEmail}`}
                      className="text-[14.5px] font-semibold tracking-[-0.02em] text-[#0B0C0E] hover:underline"
                    >
                      {contactEmail}
                    </a>
                  ) : (
                    <span className="text-[13px] text-[#6B7280]">Use the enquiry form below</span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0B0C0E]/10 bg-[#F7F7F8] px-3 py-1.5 text-[11.5px] font-medium text-[#0B0C0E] transition-colors hover:bg-[#0B0C0E] hover:text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <div className="flex items-center gap-3 border-t border-[#0B0C0E]/[0.06] pt-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F7F8] text-[#0B0C0E]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="mf-font-mono text-[10px] tracking-[0.12em] text-[#6B7280] uppercase">
                  {settings.location ? "Location" : "Contact"}
                </p>
                <p className="text-[13.5px] text-[#6B7280]">
                  {settings.location || "Use the enquiry form for project details."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form Card */}
        <div
          data-contact-card
          className="mf-gpu rounded-3xl border border-[#0B0C0E]/[0.08] bg-white p-6 shadow-[0_24px_60px_-24px_rgba(11,12,14,0.14)] sm:p-8 lg:col-span-7 lg:p-10"
        >
          {submittedResult ? (
            <div className="flex min-h-[420px] flex-col items-start justify-center py-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-[26px] font-semibold tracking-[-0.03em] text-[#0B0C0E]">
                Inquiry received.
              </h3>
              <p className="mt-2 max-w-md text-[14.5px] leading-[1.6] text-[#6B7280]">
                {submittedResult.message}
              </p>
              {submittedResult.id && (
                <p className="mf-font-mono mt-4 rounded-full border border-[#0B0C0E]/10 bg-[#F7F7F8] px-3.5 py-1 text-[11px] text-[#0B0C0E]">
                  REFERENCE // {submittedResult.id}
                </p>
              )}
              <button
                type="button"
                onClick={() => setSubmittedResult(null)}
                className="mt-7 cursor-pointer rounded-full bg-[#0B0C0E] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1E222A]"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Hidden spam honeypot field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              {/* Service Scope Selector Pills */}
              <div>
                <p className="mf-font-mono mb-2.5 text-[11px] tracking-[0.12em] text-[#6B7280] uppercase">
                  01. What are we building?
                </p>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((service) => {
                    const active = selectedService === service;
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => setSelectedService(service)}
                        aria-pressed={active}
                        className={`cursor-pointer rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition-all duration-150 active:scale-95 ${
                          active
                            ? "border-[#0B0C0E] bg-[#0B0C0E] text-white"
                            : "border-[#0B0C0E]/12 bg-[#F7F7F8] text-[#0B0C0E] hover:border-[#0B0C0E]/35"
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget & Timeline Row */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="mf-font-mono mb-2.5 text-[11px] tracking-[0.12em] text-[#6B7280] uppercase">
                    02. Estimated Budget
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {BUDGET_OPTIONS.map((budget) => {
                      const active = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          onClick={() => setSelectedBudget(budget)}
                          aria-pressed={active}
                          className={`cursor-pointer rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all duration-150 active:scale-95 ${
                            active
                              ? "border-[#0B0C0E] bg-[#0B0C0E] text-white"
                              : "border-[#0B0C0E]/12 bg-[#F7F7F8] text-[#0B0C0E] hover:border-[#0B0C0E]/35"
                          }`}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mf-font-mono mb-2.5 text-[11px] tracking-[0.12em] text-[#6B7280] uppercase">
                    03. Target Timeline
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {TIMELINE_OPTIONS.map((timeline) => {
                      const active = selectedTimeline === timeline;
                      return (
                        <button
                          key={timeline}
                          type="button"
                          onClick={() => setSelectedTimeline(timeline)}
                          aria-pressed={active}
                          className={`cursor-pointer rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all duration-150 active:scale-95 ${
                            active
                              ? "border-[#0B0C0E] bg-[#0B0C0E] text-white"
                              : "border-[#0B0C0E]/12 bg-[#F7F7F8] text-[#0B0C0E] hover:border-[#0B0C0E]/35"
                          }`}
                        >
                          {timeline}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Name & Email Inputs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="mf-name"
                    className="mb-1.5 block text-[12.5px] font-medium text-[#0B0C0E]"
                  >
                    Your name
                  </label>
                  <input
                    id="mf-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Alex Rivera"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-2xl border border-[#0B0C0E]/12 bg-[#F7F7F8] px-4 py-3 text-[14px] text-[#0B0C0E] placeholder:text-[#6B7280]/70 transition-colors focus:border-[#0B0C0E] focus:bg-white focus:outline-none"
                  />
                  {errors.name && <p className="mt-1.5 text-[12px] text-red-600">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="mf-email"
                    className="mb-1.5 block text-[12.5px] font-medium text-[#0B0C0E]"
                  >
                    Work email
                  </label>
                  <input
                    id="mf-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="alex@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-2xl border border-[#0B0C0E]/12 bg-[#F7F7F8] px-4 py-3 text-[14px] text-[#0B0C0E] placeholder:text-[#6B7280]/70 transition-colors focus:border-[#0B0C0E] focus:bg-white focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-[12px] text-red-600">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* Project Brief Textarea */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="mf-message" className="text-[12.5px] font-medium text-[#0B0C0E]">
                    Project details
                  </label>
                  <span className="mf-font-mono text-[10.5px] text-[#6B7280]">
                    {messageLength}/3000
                  </span>
                </div>
                <textarea
                  id="mf-message"
                  name="message"
                  rows={4}
                  onChange={(e) => setMessageLength(e.target.value.length)}
                  placeholder="Tell us about your website, app, or SEO goals, key features, and target launch window..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-2xl border border-[#0B0C0E]/12 bg-[#F7F7F8] px-4 py-3 text-[14px] text-[#0B0C0E] placeholder:text-[#6B7280]/70 transition-colors focus:border-[#0B0C0E] focus:bg-white focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-[12px] text-red-600">{errors.message}</p>
                )}
              </div>

              {/* Privacy Consent */}
              <div>
                <label className="flex cursor-pointer items-start gap-2.5 text-[12.5px] leading-[1.45] text-[#6B7280]">
                  <input
                    type="checkbox"
                    name="privacyAccepted"
                    defaultChecked
                    aria-invalid={Boolean(errors.privacyAccepted)}
                    className="mt-0.5 h-4 w-4 rounded border-[#0B0C0E]/25 accent-[#0B0C0E]"
                  />
                  <span>
                    I agree to let {settings.brandName} review this inquiry under our{" "}
                    <Link href="/privacy" className="font-medium text-[#0B0C0E] underline">
                      Privacy Notice
                    </Link>
                    .
                  </span>
                </label>
                {errors.privacyAccepted && (
                  <p className="mt-1.5 text-[12px] text-red-600">{errors.privacyAccepted}</p>
                )}
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="rounded-2xl border border-amber-500/30 bg-amber-50 px-4 py-3 text-[13px] text-amber-900"
                >
                  {serverError}
                </div>
              )}

              {/* Submit Button */}
              <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0B0C0E] px-6 py-3 text-[13.5px] font-medium tracking-[-0.01em] text-white shadow-[0_12px_28px_-10px_rgba(11,12,14,0.4)] transition-all duration-200 hover:bg-[#1E222A] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {submitting ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" />
                      <span>Sending inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Inquiry</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>

                <span className="mf-font-mono text-[10.5px] tracking-[0.06em] text-[#6B7280] uppercase">
                  NO SPAM · DIRECT ENGINEER REVIEW
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
