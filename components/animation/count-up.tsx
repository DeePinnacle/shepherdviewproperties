"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";

const formatter = new Intl.NumberFormat("en-NG", {
  maximumFractionDigits: 1,
});

export default function CountUp({
  value,
  suffix = "",
}: Readonly<{
  value: number;
  suffix?: string;
}>) {
  const valueRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = valueRef.current;
      if (!element) {
        return;
      }

      const matchMedia = gsap.matchMedia();
      const finalValue = `${formatter.format(value)}${suffix}`;

      matchMedia.add("(prefers-reduced-motion: reduce)", () => {
        element.textContent = finalValue;
      });

      matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
        const counter = { value: 0 };
        element.textContent = `${formatter.format(0)}${suffix}`;

        gsap.to(counter, {
          value,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            element.textContent = `${formatter.format(counter.value)}${suffix}`;
          },
        });
      });

      return () => matchMedia.revert();
    },
    { dependencies: [value, suffix], revertOnUpdate: true, scope: valueRef },
  );

  return (
    <span ref={valueRef}>
      {`${formatter.format(value)}${suffix}`}
    </span>
  );
}
