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
          <span className="brand-lockup__name">Shepherd View</span>
          <span className="brand-lockup__company">
            Properties Nig. Ltd.
          </span>
          <span className="brand-lockup__tagline">
            Where Dreams Find a Home
          </span>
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
