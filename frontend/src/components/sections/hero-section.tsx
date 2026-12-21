import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroVisual } from "@/components/sections/hero-visual";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#f6f5f1] pt-28 sm:pt-32"
    >
      <div className="container-shell grid flex-1 items-center gap-14 pb-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8 lg:pb-10">
        <div className="relative z-10 max-w-[720px]">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-black/10 bg-white/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#565b53]">
            <span className="size-1.5 rounded-full bg-[#121411]" aria-hidden="true" />
            Digital creative agency
          </p>

          <h1
            id="hero-title"
            className="mt-7 text-[clamp(2.5rem,11.5vw,4.5rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em] text-[#111310] lg:text-[clamp(4.25rem,7.2vw,7rem)]"
          >
            <span className="block">We create</span>
            <span className="block">Digital</span>
            <span className="block">Experiences</span>
          </h1>

          <p className="mt-7 max-w-[34rem] text-[15px] leading-[1.7] text-[#5f645c] sm:text-base">
            We combine creative thinking, technology, and strategy to build meaningful digital
            experiences that help brands move forward.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="/portfolio"
              className="group inline-flex h-[52px] items-center rounded-full bg-[#121411] px-6 text-sm font-semibold transition-colors hover:bg-black sm:px-7"
            >
              <span className="inline-flex items-center gap-3 text-white">
                Explore our work
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
            <Link
              href="/contact"
              className="group inline-flex h-[52px] items-center rounded-full border border-black/15 px-6 text-sm font-semibold transition-colors hover:border-black/35 hover:bg-white/60"
            >
              <span className="inline-flex items-center gap-2.5 text-[#121411]">
                {"Let's Talk"}
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </Link>
          </div>
        </div>

        <HeroVisual />
      </div>

      <div className="relative z-10 border-t border-black/10">
        <div className="container-shell flex flex-col gap-2 py-5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#7b8078] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6">
          <span>Independent creative agency</span>
          <span>Strategy · Design · Development</span>
          <span className="inline-flex items-center gap-2">
            Scroll to explore
            <ArrowDown size={12} aria-hidden="true" />
          </span>
        </div>
      </div>
    </section>
  );
}
