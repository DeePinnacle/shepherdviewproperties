"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import MenuToggle from "@/components/animation/menu-toggle";
import { siteNavItems } from "@/lib/constants/nav";

export default function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    function closeOnHistoryNavigation() {
      setIsOpen(false);
    }

    window.addEventListener("popstate", closeOnHistoryNavigation);
    return () => {
      window.removeEventListener("popstate", closeOnHistoryNavigation);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        document.getElementById("mobile-navigation-trigger")?.focus();
        wasOpenRef.current = false;
      }
      return;
    }

    wasOpenRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current
      ?.querySelector<HTMLElement>(".mobile-navigation__link")
      ?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !menuRef.current) {
        return;
      }

      const focusableElements = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <div className="mobile-navigation">
      <MenuToggle
        id="mobile-navigation-trigger"
        isOpen={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      />
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={menuRef}
              id="mobile-navigation-panel"
              className="mobile-navigation__overlay"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mobile-navigation__top">
                <Link
                  className="brand-lockup"
                  href="/"
                  onClick={closeMenu}
                  aria-label="Shepherd View Properties home"
                >
                  <Image
                    className="brand-lockup__logo"
                    src="/logo.png"
                    alt="Shepherd View Properties"
                    width={600}
                    height={596}
                  />
                </Link>
                <MenuToggle isOpen onClick={closeMenu} />
              </div>

              <nav
                className="mobile-navigation__links"
                aria-label="Mobile navigation"
              >
                {siteNavItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.32,
                      delay: 0.04 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      className="mobile-navigation__link"
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mobile-navigation__footer">
                <span className="mobile-navigation__tagline">
                  Where Dreams Find a Home
                </span>
                <Link
                  className="mobile-navigation__inquiry"
                  href="/contact"
                  onClick={closeMenu}
                >
                  Make an inquiry
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </div>
  );
}
