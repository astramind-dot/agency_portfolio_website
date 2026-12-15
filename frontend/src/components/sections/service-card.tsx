import Link from "next/link";
import {
  ArrowUpRight,
  Layers3,
  Monitor,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { Service } from "@/types/content";
import { Reveal } from "@/components/motion/reveal";

const serviceIcons = {
  monitor: Monitor,
  search: Search,
  "shopping-bag": ShoppingBag,
  refresh: RefreshCw,
  shield: ShieldCheck,
  sparkles: Sparkles,
};

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Layers3;
  return (
    <Reveal>
      <Link href={`/services/${service.slug}`} className="service-card">
        <div className="service-card-top">
          <span className="service-index">0{index + 1}</span>
          <span className="service-icon">
            <Icon size={19} strokeWidth={1.7} />
          </span>
        </div>
        <div>
          <p className="service-category">{service.category}</p>
          <h3>{service.title}</h3>
          <p className="service-summary">{service.summary}</p>
        </div>
        <span className="service-card-link">
          Explore service <ArrowUpRight size={16} />
        </span>
      </Link>
    </Reveal>
  );
}
