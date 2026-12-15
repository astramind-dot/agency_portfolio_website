import type { Faq } from "@/types/content";
import { Reveal } from "@/components/motion/reveal";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq-list">
      {items.map((item, index) => (
        <Reveal key={item.id}>
          <details className="faq-item">
            <summary>
              <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.question}</span>
              <span className="faq-toggle" aria-hidden="true" />
            </summary>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
