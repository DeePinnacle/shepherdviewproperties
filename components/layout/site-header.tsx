import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DesktopNavigation from "@/components/layout/desktop-navigation";
import MobileNavigation from "@/components/layout/mobile-navigation";

export default function SiteHeader() {
  return (
    <header className="site-header site-header--overlay">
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
            priority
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
