import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { SiteSettings } from "@/types/content";
import { Reveal } from "@/components/motion/reveal";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="site-footer">
      <div className="footer-top container-shell">
        <Reveal>
          <div className="footer-pitch">
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" /> Have something good in mind?
            </p>
            <h2>
              Let’s make it
              <br />
              <span>matter.</span>
            </h2>
            <p className="footer-intro">{settings.footerIntro}</p>
            <Link className="footer-email" href="/contact">
              Tell us what you’re building <ArrowUpRight size={18} />
            </Link>
          </div>
        </Reveal>
        <div className="footer-links-grid">
          <div>
            <p className="footer-label">Explore</p>
            <ul>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/portfolio">Selected work</Link>
              </li>
              <li>
                <Link href="/about">The studio</Link>
              </li>
              <li>
                <Link href="/#videos">Watch</Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="footer-label">Say hello</p>
            <ul>
              {settings.email && (
                <li>
                  <a href={`mailto:${settings.email}`}>{settings.email}</a>
                </li>
              )}
              {settings.phone && (
                <li>
                  <a href={`tel:${settings.phone.replaceAll(" ", "")}`}>{settings.phone}</a>
                </li>
              )}
              {settings.location && (
                <li>
                  <span>{settings.location}</span>
                </li>
              )}
              {!settings.email && !settings.phone && !settings.location && (
                <li>
                  <span>Contact details to be confirmed</span>
                </li>
              )}
            </ul>
          </div>
          <div>
            <p className="footer-label">Elsewhere</p>
            {settings.socialLinks.length ? (
              <ul>
                {settings.socialLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noreferrer">
                      {item.label} <ArrowUpRight size={13} />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <span className="footer-pending">Social links to be confirmed</span>
            )}
          </div>
        </div>
      </div>
      <div className="footer-bottom container-shell">
        <Link
          href="/"
          className="brand-lockup brand-lockup-footer"
          aria-label={`${settings.brandName} home`}
        >
          {settings.logoUrl ? (
            <span
              className="brand-image brand-image-footer"
              role="img"
              aria-label={settings.logoAlt}
              style={{ backgroundImage: `url("${settings.logoUrl}")` }}
            />
          ) : (
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
          )}
          <span className="brand-name">{settings.brandName}</span>
        </Link>
        <p>{settings.copyrightText}</p>
        <div className="footer-legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
