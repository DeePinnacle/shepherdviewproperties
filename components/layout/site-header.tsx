"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import DesktopNavigation from "@/components/layout/desktop-navigation";
import MobileNavigation from "@/components/layout/mobile-navigation";

export default function SiteHeader() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isPropertyPage = pathname.startsWith("/properties");

  return (
    <header
      className={`site-header${isHomePage ? " site-header--home" : ""}${
        isPropertyPage ? " site-header--property" : ""
      }`}
    >
      <div className="site-header__inner">
        <Link
          className="brand-lockup site-header__brand"
          href="/"
          aria-label="Shepherd View Properties home"
        >
          <Image
            className="brand-lockup__logo"
            src="/logo.png"
            alt="Shepherd View Properties"
            width={600}
            height={596}
            preload
          />
        </Link>

        <DesktopNavigation />

        <Link className="header-inquiry" href="/contact">
          Inquire now
          <ArrowRight aria-hidden="true" size={16} />
        </Link>

        <MobileNavigation />
      </div>
    </header>
  );
}
