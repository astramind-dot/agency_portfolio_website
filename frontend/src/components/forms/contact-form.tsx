"use client";

import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, Check, LoaderCircle } from "lucide-react";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { api } from "@/lib/axios";
import type { InquiryPayload } from "@/types/content";

const inquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(100, "Please keep your name under 100 characters."),
  email: z.email("Enter a valid email address.").max(254, "Email address is too long."),
  service: z.string().max(100).optional(),
  budget: z.string().max(100).optional(),
  timeline: z.string().max(100).optional(),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more (at least 20 characters). ")
    .max(3000, "Please keep your message under 3,000 characters."),
  privacyAccepted: z.literal(true, { error: "Please accept the privacy notice to continue." }),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof inquirySchema>, string>>;

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formStatus, setFormStatus] = useState<string>("");
  const inquiry = useMutation({
    mutationFn: async (payload: InquiryPayload) => (await api.post("/inquiries", payload)).data,
    onSuccess: () => {
      setFormStatus(
        "Thanks for reaching out. Your note is on its way, and we’ll be in touch soon.",
      );
      setErrors({});
      const form = document.getElementById("contact-form") as HTMLFormElement | null;
      form?.reset();
    },
    onError: () => {
      setFormStatus(
        "We couldn’t send your message just now. Your details are still here. Please try again when the enquiry service is available.",
      );
    },
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("");
    const formData = new FormData(event.currentTarget);
    const raw = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      service: String(formData.get("service") ?? "") || undefined,
      budget: String(formData.get("budget") ?? "") || undefined,
      timeline: String(formData.get("timeline") ?? "") || undefined,
      message: String(formData.get("message") ?? ""),
      privacyAccepted: formData.get("privacyAccepted") === "on",
    };
    const result = inquirySchema.safeParse(raw);
    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FieldErrors;
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setFormStatus("Please check the highlighted fields.");
      return;
    }
    setErrors({});
    inquiry.mutate({ ...result.data, source: "contact-page" });
  }

  return (
    <form id="contact-form" className="contact-form" onSubmit={submit} noValidate>
      <div className="form-heading">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> Tell us about it
        </p>
        <h2>
          What are you
          <br />
          looking to make?
        </h2>
      </div>
      <div className="form-grid">
        <Field
          label="Your name"
          name="name"
          error={errors.name}
          placeholder="Name"
          autoComplete="name"
        />
        <Field
          label="Email address"
          name="email"
          error={errors.email}
          placeholder="you@company.com"
          type="email"
          autoComplete="email"
        />
        <SelectField
          label="What do you need?"
          name="service"
          error={errors.service}
          options={[
            "Website design & development",
            "Search & SEO",
            "E-commerce or booking",
            "Website redesign",
            "Ongoing care",
            "Not sure yet",
          ]}
        />
        <SelectField
          label="Approximate budget"
          name="budget"
          error={errors.budget}
          options={[
            "Under €2,000",
            "€2,000 – €5,000",
            "€5,000 – €10,000",
            "€10,000+",
            "Let’s discuss",
          ]}
        />
        <SelectField
          label="When would you like to start?"
          name="timeline"
          error={errors.timeline}
          options={["As soon as possible", "Within 1–2 months", "In 3–6 months", "I’m exploring"]}
        />
        <div className="field field-wide">
          <label htmlFor="message">A little about the project</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="What are you hoping to improve?"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <span className="field-error" id="message-error">
              {errors.message}
            </span>
          )}
        </div>
      </div>
      <label className="consent-row">
        <input
          type="checkbox"
          name="privacyAccepted"
          aria-invalid={Boolean(errors.privacyAccepted)}
        />
        <span>
          I agree that Astramind may use these details to respond to my enquiry. Read our{" "}
          <Link href="/privacy">Privacy Notice</Link>.
        </span>
      </label>
      {errors.privacyAccepted && (
        <span className="field-error consent-error">{errors.privacyAccepted}</span>
      )}
      <div className="form-submit-row">
        <button type="submit" className="button button-lime" disabled={inquiry.isPending}>
          {inquiry.isPending ? (
            <>
              Sending <LoaderCircle className="spin" size={16} />
            </>
          ) : (
            <>
              Send enquiry <ArrowUpRight size={17} />{" "}
            </>
          )}
        </button>
        <p>No pressure. Just a useful first conversation.</p>
      </div>
      <p
        className={`form-status ${inquiry.isSuccess ? "form-status-success" : ""}`}
        role="status"
        aria-live="polite"
      >
        {formStatus && (
          <>
            {inquiry.isSuccess && <Check size={16} />}
            {formStatus}
          </>
        )}
      </p>
      {inquiry.isError && (
        <p className="form-fallback">
          The enquiry service may not be connected yet. Your message is still here; please try again
          once the service is available.
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  error,
  ...props
}: {
  label: string;
  name: string;
  error?: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        placeholder={props.placeholder}
        type={props.type ?? "text"}
        autoComplete={props.autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />
      {error && (
        <span className="field-error" id={`${name}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}

function SelectField({
  label,
  name,
  error,
  options,
}: {
  label: string;
  name: string;
  error?: string;
  options: string[];
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <select
        id={name}
        name={name}
        defaultValue=""
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      >
        <option value="">Choose one</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && (
        <span className="field-error" id={`${name}-error`}>
          {error}
        </span>
      )}
    </div>
  );
}
