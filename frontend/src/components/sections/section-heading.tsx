import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

export function SectionHeading({
  eyebrow,
  title,
  body,
  action,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  action?: ReactNode;
  light?: boolean;
}) {
  return (
    <Reveal>
      <div className={`section-heading ${light ? "section-heading-light" : ""}`}>
        <div>
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            {eyebrow}
          </p>
          <h2>{title}</h2>
          {body && <p className="section-heading-copy">{body}</p>}
        </div>
        {action && <div className="section-heading-action">{action}</div>}
      </div>
    </Reveal>
  );
}
