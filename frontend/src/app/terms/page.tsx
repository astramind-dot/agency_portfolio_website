import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "Draft terms for the Astramind Agency website.",
};

export default function TermsPage() {
  return (
    <main className="page-main legal-page container-shell">
      <p className="eyebrow">
        <span className="eyebrow-dot" /> Legal
      </p>
      <h1>
        Terms and
        <br />
        <span>conditions.</span>
      </h1>
      <div className="legal-draft">
        <strong>Draft — review required before launch</strong>
        <p>
          This page is a structural placeholder. Replace it with terms that reflect the actual
          business, website use, intellectual property and applicable jurisdiction.
        </p>
        <p>Do not publish or rely on this placeholder as final legal terms.</p>
      </div>
      <div className="legal-body">
        <h2>Using this website</h2>
        <p>
          Content and project information will be maintained by the website operator. Confirm
          permissions and accuracy before publishing client work or third-party marks.
        </p>
        <h2>Project enquiries</h2>
        <p>
          Sending an enquiry through this website does not itself create a service agreement. Any
          engagement should be covered by a separate written agreement.
        </p>
        <h2>Contact</h2>
        <p>Confirmed operator contact details will be added before publication.</p>
      </div>
    </main>
  );
}
