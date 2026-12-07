"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteNavItems } from "@/lib/constants/nav";

export default function DesktopNavigation() {
  const pathname = usePathname();

  return (
    <nav className="desktop-navigation" aria-label="Main navigation">
      {siteNavItems.map((item) => {
        const isCurrentPage = pathname === item.href;

        return (
          <Link
            key={item.href}
            className="desktop-navigation__link"
            href={item.href}
            aria-current={isCurrentPage ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
