import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "Draft privacy notice for the Astramind Agency website.",
};

export default function PrivacyPage() {
  return (
    <main className="page-main legal-page container-shell">
      <p className="eyebrow">
        <span className="eyebrow-dot" /> Legal
      </p>
      <h1>
        Privacy
        <br />
        <span>notice.</span>
      </h1>
      <div className="legal-draft">
        <strong>Draft — review required before launch</strong>
        <p>
          This page is a structural placeholder. Replace it with a privacy notice that describes the
          actual website operator, hosting, inquiry handling, cookies, analytics, retention periods,
          user rights and applicable jurisdiction.
        </p>
        <p>Do not publish or rely on this placeholder as a final legal policy.</p>
      </div>
      <div className="legal-body">
        <h2>Information you choose to share</h2>
        <p>
          The contact form is designed to collect only the details needed to respond to a project
          enquiry. Final retention and access rules must be confirmed with the operator.
        </p>
        <h2>External services</h2>
        <p>
          YouTube embeds load only after you choose to play a video. The final notice must explain
          any requests made to YouTube and the relevant privacy choices.
        </p>
        <h2>Contact</h2>
        <p>Confirmed operator contact details will be added before publication.</p>
      </div>
    </main>
  );
}
