import type { Metadata } from "next";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Start a conversation",
  description:
    "Tell Astramind what you are working on. Start with a useful, no-pressure conversation.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <main className="page-main contact-page">
      <section className="contact-intro container-shell">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> Start a conversation
        </p>
        <h1>
          Every good thing
          <br />
          starts <span>somewhere.</span>
        </h1>
        <p className="contact-lede">
          Tell us what you are trying to move forward. We will help you find a clear next step.
        </p>
      </section>
      <section className="contact-content section-pad">
        <div className="container-shell contact-layout">
          <div className="contact-aside">
            <div className="contact-info-card">
              <p className="eyebrow">
                <span className="eyebrow-dot" /> A few details
              </p>
              <h2>
                Make yourself
                <br />
                <span>at home.</span>
              </h2>
              {settings.email && (
                <a className="contact-detail" href={`mailto:${settings.email}`}>
                  <span>
                    <Mail size={18} />
                  </span>
                  <small>Email</small>
                  <b>{settings.email}</b>
                </a>
              )}
              {settings.phone && (
                <a className="contact-detail" href={`tel:${settings.phone.replaceAll(" ", "")}`}>
                  <span>
                    <Phone size={18} />
                  </span>
                  <small>Phone</small>
                  <b>{settings.phone}</b>
                </a>
              )}
              {settings.location && (
                <div className="contact-detail">
                  <span>
                    <MapPin size={18} />
                  </span>
                  <small>Studio</small>
                  <b>{settings.location}</b>
                </div>
              )}
              {!settings.email && !settings.phone && !settings.location && (
                <p className="contact-pending">
                  Official contact details will be added after they are confirmed.
                </p>
              )}
              <div className="response-note">
                <Clock3 size={17} />
                <p>
                  We usually reply within two working days.
                  <br />
                  <span>No pressure, no pitch deck required.</span>
                </p>
              </div>
            </div>
            <div className="contact-aside-bottom">
              <span>Or just send a note.</span>
              <ArrowUpRight size={16} />
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
