"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface MenuToggleProps {
  isOpen: boolean;
  onClick: () => void;
  id?: string;
}

export default function MenuToggle({ isOpen, onClick, id }: MenuToggleProps) {
  const scopeRef = useRef<HTMLButtonElement>(null);
  const topLineRef = useRef<HTMLSpanElement>(null);
  const middleLineRef = useRef<HTMLSpanElement>(null);
  const bottomLineRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (!topLineRef.current || !middleLineRef.current || !bottomLineRef.current) {
        return;
      }

      const topLine = topLineRef.current;
      const middleLine = middleLineRef.current;
      const bottomLine = bottomLineRef.current;
      const matchMedia = gsap.matchMedia();

      matchMedia.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(topLine, { y: isOpen ? 6 : 0, rotation: isOpen ? 45 : 0 });
        gsap.set(middleLine, { opacity: isOpen ? 0 : 1 });
        gsap.set(bottomLine, { y: isOpen ? -6 : 0, rotation: isOpen ? -45 : 0 });
      });

      matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(topLine, {
          y: isOpen ? 6 : 0,
          rotation: isOpen ? 45 : 0,
          duration: 0.3,
          ease: "power2.inOut",
        });
        gsap.to(middleLine, {
          opacity: isOpen ? 0 : 1,
          duration: 0.18,
          ease: "power2.out",
        });
        gsap.to(bottomLine, {
          y: isOpen ? -6 : 0,
          rotation: isOpen ? -45 : 0,
          duration: 0.3,
          ease: "power2.inOut",
        });
      });

      return () => matchMedia.revert();
    },
    { dependencies: [isOpen], scope: scopeRef, revertOnUpdate: true },
  );

  return (
    <button
      ref={scopeRef}
      id={id}
      className="menu-toggle"
      type="button"
      aria-label={isOpen ? "Close navigation" : "Open navigation"}
      aria-expanded={isOpen}
      aria-controls="mobile-navigation-panel"
      onClick={onClick}
    >
      <span className="menu-toggle__icon" aria-hidden="true">
        <span
          ref={topLineRef}
          className="menu-toggle__line menu-toggle__line--top"
        />
        <span
          ref={middleLineRef}
          className="menu-toggle__line menu-toggle__line--middle"
        />
        <span
          ref={bottomLineRef}
          className="menu-toggle__line menu-toggle__line--bottom"
        />
      </span>
    </button>
  );
}
