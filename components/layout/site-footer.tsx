import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { cacheLife } from "next/cache";
import { siteNavItems } from "@/lib/constants/nav";
import { site } from "@/lib/config/site";

const footerNavigationHrefs = new Set(["/", "/properties", "/about"]);
const footerNavigationItems = siteNavItems.filter(({ href }) =>
  footerNavigationHrefs.has(href),
);
const showPlaceholders = process.env.NODE_ENV === "development";
const whatsappNumber = site.contact.whatsapp.value.replace(/\D/g, "");
const configuredPhones = site.contact.phones.filter(
  ({ isPlaceholder, value }) => !isPlaceholder && value.trim().length > 0,
);
const hasUnconfirmedPhone = site.contact.phones.some(
  ({ isPlaceholder }) => isPlaceholder,
);
const hasConfiguredEmail =
  !site.contact.email.isPlaceholder && site.contact.email.value.trim().length > 0;
const whatsappMessage = `Hello ${site.shortName}, I would like to know more about your property and estate options.`;
const whatsappUrl =
  !site.contact.whatsapp.isPlaceholder && whatsappNumber.length > 0
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
    : undefined;

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

/** Shared site footer with verified contact details and responsive navigation. */
export default async function SiteFooter() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="mt-auto border-t-4 border-brand-orange bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 sm:pb-14 sm:pt-16 lg:px-12">
        <div className="grid gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_minmax(10rem,0.7fr)_minmax(14rem,0.95fr)_minmax(14rem,1fr)] lg:gap-12 lg:pb-12">
          <div className="max-w-sm">
            <Link
              aria-label={`${site.shortName} home`}
              className="inline-flex rounded-sm bg-white p-2.5 shadow-lg shadow-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-logo"
              href="/"
            >
              <Image
                alt={`${site.name} logo`}
                className="h-auto w-44 sm:w-48"
                height={596}
                sizes="(min-width: 640px) 192px, 176px"
                src="/logo.png"
                width={600}
              />
            </Link>
            <p className="mt-4 font-heading text-lg italic text-white/85">
              {site.tagline}
            </p>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Explore property listings and estate information, then speak
              with Shepherd View Properties to confirm details and next steps.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
              Explore
            </h2>
            <ul className="mt-4 space-y-1">
              {footerNavigationItems.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-logo"
                    href={href}
                  >
                    {href === "/properties" ? "Browse estates & properties" : label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-brand-orange-logo"
                      size={14}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
              Get in touch
            </h2>
            <div className="mt-4 space-y-4">
              <p className="flex items-start gap-3 text-sm leading-6 text-white/75">
                <MapPin
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-brand-orange-logo"
                  size={17}
                />
                <span>
                  {site.office.city}, {site.office.state}, Nigeria
                  {site.office.addressLines.length > 0 ? (
                    <span className="mt-1 block">
                      {site.office.addressLines.join(", ")}
                    </span>
                  ) : !site.office.address.isPlaceholder &&
                  site.office.address.value.trim().length > 0 ? (
                    <span className="mt-1 block">
                      {site.office.address.value}
                    </span>
                  ) : showPlaceholders && site.office.address.isPlaceholder ? (
                    <span className="mt-1 block text-white/55">
                      Full office address to be confirmed
                    </span>
                  ) : null}
                </span>
              </p>

              {whatsappUrl ? (
                <a
                  aria-label={`Chat with ${site.shortName} on WhatsApp (opens in a new tab)`}
                  className="group inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-brand-orange-logo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-logo"
                  href={whatsappUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MessageCircle
                    aria-hidden="true"
                    className="shrink-0 text-brand-orange-logo"
                    size={18}
                  />
                  Chat with us on WhatsApp
                  <ArrowUpRight
                    aria-hidden="true"
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    size={15}
                  />
                  <span className="sr-only">Opens in a new tab</span>
                </a>
              ) : showPlaceholders ? (
                <p className="flex min-h-11 items-center gap-3 text-sm text-white/55">
                  <MessageCircle
                    aria-hidden="true"
                    className="text-brand-orange-logo"
                    size={18}
                  />
                  WhatsApp contact to be confirmed
                </p>
              ) : null}

              {configuredPhones.map((phone) => (
                <a
                  className="inline-flex min-h-11 items-center gap-3 text-sm text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-logo"
                  href={`tel:${phone.value.replace(/\D/g, "")}`}
                  key={phone.value}
                >
                  <Phone
                    aria-hidden="true"
                    className="text-brand-orange-logo"
                    size={17}
                  />
                  {phone.value}
                </a>
              ))}
              {showPlaceholders && hasUnconfirmedPhone ? (
                <p className="flex items-center gap-3 text-sm text-white/55">
                  <Phone
                    aria-hidden="true"
                    className="text-brand-orange-logo"
                    size={17}
                  />
                  Phone details to be confirmed
                </p>
              ) : null}
              {hasConfiguredEmail ? (
                <a
                  className="inline-flex min-h-11 items-center gap-3 text-sm text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-logo"
                  href={`mailto:${site.contact.email.value}`}
                >
                  <Mail
                    aria-hidden="true"
                    className="text-brand-orange-logo"
                    size={17}
                  />
                  {site.contact.email.value}
                </a>
              ) : null}
              {showPlaceholders && site.contact.email.isPlaceholder ? (
                <p className="flex items-center gap-3 text-sm text-white/55">
                  <Mail
                    aria-hidden="true"
                    className="text-brand-orange-logo"
                    size={17}
                  />
                  Email address to be confirmed
                </p>
              ) : null}
              {showPlaceholders && site.socials.length === 0 ? (
                <p className="text-xs leading-5 text-white/50">
                  Official social links to be confirmed.
                </p>
              ) : null}
              {site.socials.length > 0 ? (
                <ul className="space-y-1">
                  {site.socials.map(({ platform, url }) => (
                    <li key={platform}>
                      <a
                        className="inline-flex min-h-11 items-center gap-2 text-sm text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange-logo"
                        href={url}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {platform}
                        <ArrowUpRight aria-hidden="true" size={14} />
                        <span className="sr-only">Opens in a new tab</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
              Before you decide
            </h2>
            <p className="mt-4 text-sm leading-6 text-white/70">
              Confirm availability and listing details directly with the
              company. Property purchases and final transactions are handled
              in person.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs leading-5 text-white/60 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pr-20">
          <p>© {currentYear} {site.name}</p>
          <p>
            {site.company.rcNumber
              ? `RC ${site.company.rcNumber}`
              : "Company registration details to be confirmed"}
          </p>
        </div>
      </div>
    </footer>
  );
}
