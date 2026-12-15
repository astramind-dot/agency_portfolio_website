"use client";

import { Slot } from "@radix-ui/react-slot";
import { useEffect, useRef, type ReactElement } from "react";

export function Reveal({
  children,
  delay = 0,
  hero = false,
}: {
  children: ReactElement;
  delay?: number;
  hero?: boolean;
}) {
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let revert: (() => void) | undefined;

    void (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !element.isConnected) return;

      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: hero ? 22 : 26 },
          {
            autoAlpha: 1,
            y: 0,
            duration: hero ? 0.8 : 0.75,
            delay,
            ease: hero ? "power3.out" : "power2.out",
            immediateRender: false,
            ...(hero ? {} : { scrollTrigger: { trigger: element, start: "top 90%", once: true } }),
          },
        );
      }, element);
      revert = () => context.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [delay, hero]);

  return (
    <Slot ref={elementRef} data-motion-reveal="true">
      {children}
    </Slot>
  );
}
