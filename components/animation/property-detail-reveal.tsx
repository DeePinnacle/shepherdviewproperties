"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";

export default function PropertyDetailReveal({
  children,
}: Readonly<{ children: ReactNode }>) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const matchMedia = gsap.matchMedia();
      const targets = "[data-property-detail-reveal]";

      matchMedia.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(targets, { clearProps: "opacity,transform" });
      });

      matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(targets, scopeRef.current).forEach(
          (element) => {
            gsap.fromTo(
              element,
              { opacity: 0, y: 16 },
              {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 88%",
                  once: true,
                },
              },
            );
          },
        );
      });

      return () => matchMedia.revert();
    },
    { scope: scopeRef },
  );

  return (
    <div className="contents" ref={scopeRef}>
      {children}
    </div>
  );
}
