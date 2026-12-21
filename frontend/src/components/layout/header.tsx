"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SiteSettings } from "@/types/content";
import { useThemeMode } from "@/providers/theme-provider";

export function Header({ settings }: { settings: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const { theme, toggleTheme } = useThemeMode();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header className="site-header">
      <nav ref={navRef} className="nav-shell" aria-label="Main navigation">
        <Link href="/" className="brand-lockup" aria-label={`${settings.brandName} home`}>
          {settings.logoUrl ? (
            <span
              className="brand-image"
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

        <div className={cn("nav-links", open && "nav-links-open")} id="primary-navigation">
          {siteConfig.navigation.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn("nav-link", active && "nav-link-active")}
              >
                {item.label}
              </Link>
            );
          })}
          <Button asChild size="sm" className="nav-mobile-cta">
            <Link href="/contact" onClick={() => setOpen(false)}>
              Start a project <ArrowUpRight size={15} />
            </Link>
          </Button>
        </div>

        <Button asChild variant="outline" size="sm" className="nav-desktop-cta">
          <Link href="/contact">
            Start a project <ArrowUpRight size={15} />
          </Link>
        </Button>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <button
          type="button"
          className="nav-menu-button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
    </header>
  );
}
