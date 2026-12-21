"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        solid
          ? "border-black/10 bg-[#f6f5f1]/85 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Main navigation"
        className="container-shell grid h-20 grid-cols-[1fr_auto_1fr] items-center gap-6"
      >
        <Link
          href="/"
          aria-label="ASTRAMIND home"
          className="group inline-flex items-center gap-2.5 justify-self-start"
        >
          <span className="grid size-8 place-items-center rounded-full bg-[#121411] text-white transition-transform duration-300 group-hover:rotate-45">
            <AstraMark />
          </span>
          <span className="text-[15px] font-bold uppercase tracking-[0.16em] text-[#121411]">
            Astramind
          </span>
        </Link>

        <ul className="hidden items-center gap-9 justify-self-center md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative inline-flex items-center py-2 text-[13px] font-medium tracking-[-0.01em]"
                >
                  <span
                    className={cn(
                      "text-[#3f443d] transition-colors group-hover:text-[#121411]",
                      active && "text-[#121411]",
                    )}
                  >
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#121411] transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5 justify-self-end">
          <Link
            href="/contact"
            className="group hidden h-11 items-center gap-2.5 rounded-full bg-[#121411] pl-5 pr-3.5 text-[13px] font-semibold transition-colors hover:bg-black sm:inline-flex"
          >
            <span className="text-white">{"Let's Talk"}</span>
            <span className="grid size-6 place-items-center rounded-full bg-white/10 text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="grid size-11 place-items-center rounded-full border border-black/10 bg-white/60 text-[#121411] transition-colors hover:bg-white md:hidden"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-black/10 bg-[#f6f5f1]/95 backdrop-blur-xl md:hidden"
        >
          <div className="container-shell py-5">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="border-b border-black/10 last:border-0">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="flex items-center justify-between py-3.5 text-base font-medium"
                    >
                      <span
                        className={cn(
                          "text-[#3f443d] transition-colors",
                          active && "text-[#121411]",
                        )}
                      >
                        {item.label}
                      </span>
                      {active && (
                        <span className="size-1.5 rounded-full bg-[#121411]" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#121411] text-sm font-semibold sm:hidden"
            >
              <span className="inline-flex items-center gap-2 text-white">
                {"Let's Talk"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function AstraMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 1.5c.7 5.9 4.6 9.8 10.5 10.5-5.9.7-9.8 4.6-10.5 10.5C11.3 16.6 7.4 12.7 1.5 12 7.4 11.3 11.3 7.4 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}
