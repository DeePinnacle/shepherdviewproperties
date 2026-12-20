import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Headset,
} from "lucide-react";
import Image from "next/image";
import { contactContent } from "@/lib/content/contact";
import { site } from "@/lib/config/site";
import ContactForm from "@/components/sections/contact-form";
import ContactMap from "@/components/sections/contact-map";

const showPlaceholders = process.env.NODE_ENV === "development";

/** Shows the contact details and responsive inquiry form from the supplied reference. */
export default function ContactExperience() {
  const configuredPhones = site.contact.phones.filter(
    ({ isPlaceholder, value }) =>
      !isPlaceholder && value.trim().length > 0,
  );
  const hasConfiguredEmail =
    !site.contact.email.isPlaceholder &&
    site.contact.email.value.trim().length > 0;
  const hasConfiguredAddress =
    !site.office.address.isPlaceholder &&
    site.office.address.value.trim().length > 0;
  const whatsappNumber = site.contact.whatsapp.value.replace(/\D/g, "");
  const whatsappUrl =
    !site.contact.whatsapp.isPlaceholder && whatsappNumber.length > 0
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          `Hello ${site.shortName}, I would like to discuss property options.`,
        )}`
      : undefined;

  return (
    <>
      <section
        aria-labelledby="contact-title"
        className="relative isolate overflow-hidden bg-white"
        id="contact"
      >
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <Image
            alt=""
            className="object-cover object-[64%_center]"
            fill
            preload
            sizes="100vw"
            src="/hero-image-3.png"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-r from-white via-white/80 to-white/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] bg-gradient-to-b from-white/10 via-transparent to-white/15"
        />

        <div className="relative z-10 mx-auto grid min-h-[calc(100svh-5.5rem)] w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(25rem,0.82fr)] lg:gap-12 lg:px-12 lg:py-10">
          <ContactForm />

            <div className="order-2 max-w-2xl py-2 lg:order-1 lg:py-8">
              <div className="inline-flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-brand-orange" />
                <span className="inline-flex items-center gap-2 bg-white/80 px-4 py-2 text-sm font-bold text-brand-navy shadow-sm">
                  <Headset
                    aria-hidden="true"
                    className="text-brand-orange"
                    size={18}
                  />
                  {contactContent.eyebrow}
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-brand-orange" />
              </div>

              <h1
                className="mt-5 max-w-xl font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.045em] text-brand-navy sm:text-5xl lg:text-5xl"
                id="contact-title"
              >
                {contactContent.titleLead}{" "}
                <span className="text-brand-orange">
                  {contactContent.titleAccent}
                </span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-brand-navy/80 sm:text-lg sm:leading-8">
                {contactContent.introduction}
              </p>

              <dl className="mt-7 grid max-w-xl gap-4 sm:gap-5">
                {configuredPhones.length > 0 || showPlaceholders ? (
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center bg-white/85 text-brand-navy shadow-sm">
                      <Phone aria-hidden="true" size={18} />
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <dt className="text-sm font-bold text-brand-navy">
                        Call us
                      </dt>
                      <dd className="mt-0.5 text-sm leading-5 text-brand-navy/75">
                        {configuredPhones.length > 0
                          ? configuredPhones.map((phone) => (
                              <a
                                className="block min-h-6 w-fit underline decoration-brand-orange/60 underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                                href={`tel:${phone.value.replace(/\D/g, "")}`}
                                key={phone.value}
                              >
                                {phone.value}
                              </a>
                            ))
                          : "Phone number to be confirmed"}
                      </dd>
                    </div>
                  </div>
                ) : null}

                {hasConfiguredEmail || showPlaceholders ? (
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center bg-white/85 text-brand-navy shadow-sm">
                      <Mail aria-hidden="true" size={18} />
                    </span>
                    <div className="min-w-0 pt-0.5">
                      <dt className="text-sm font-bold text-brand-navy">
                        Email us
                      </dt>
                      <dd className="mt-0.5 text-sm leading-5 text-brand-navy/75">
                        {hasConfiguredEmail ? (
                          <a
                            className="underline decoration-brand-orange/60 underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                            href={`mailto:${site.contact.email.value}`}
                          >
                            {site.contact.email.value}
                          </a>
                        ) : (
                          "Email address to be confirmed"
                        )}
                      </dd>
                    </div>
                  </div>
                ) : null}

                <div className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center bg-white/85 text-brand-navy shadow-sm">
                    <MapPin aria-hidden="true" size={18} />
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <dt className="text-sm font-bold text-brand-navy">
                      Visit us
                    </dt>
                    <dd className="mt-0.5 text-sm leading-5 text-brand-navy/75">
                      {site.office.city}, {site.office.state}, Nigeria
                      {site.office.addressLines.length > 0 ? (
                        <span className="block">
                          {site.office.addressLines.join(", ")}
                        </span>
                      ) : hasConfiguredAddress ? (
                        <span className="block">
                          {site.office.address.value}
                        </span>
                      ) : showPlaceholders ? (
                        <span className="block">
                          Full office address to be confirmed
                        </span>
                      ) : null}
                    </dd>
                  </div>
                </div>
              </dl>

              {showPlaceholders ? (
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs leading-5 text-brand-navy/65">
                  <p className="inline-flex items-center gap-1.5">
                    <Clock3 aria-hidden="true" size={14} />
                    Office hours to be confirmed
                  </p>
                  {site.socials.length === 0 ? (
                    <p>Official social links to be confirmed</p>
                  ) : null}
                </div>
              ) : null}

              {site.socials.length > 0 ? (
                <ul
                  aria-label="Social media"
                  className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm"
                >
                  {site.socials.map(({ platform, url }) => (
                    <li key={platform}>
                      <a
                        className="inline-flex min-h-11 items-center gap-1 font-semibold text-brand-navy underline decoration-brand-orange/60 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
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

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  className="group inline-flex min-h-12 items-center justify-center gap-2 bg-brand-orange px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                  href="#contact-form"
                >
                  Get in touch
                  <ArrowRight
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                    size={17}
                  />
                </a>
                {whatsappUrl ? (
                  <a
                    aria-label={`Chat with ${site.shortName} on WhatsApp (opens in a new tab)`}
                    className="group inline-flex min-h-12 items-center justify-center gap-2 border border-brand-navy/35 bg-white/75 px-6 py-3 text-sm font-semibold text-brand-navy transition-colors hover:border-brand-navy hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                    href={whatsappUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <MessageCircle aria-hidden="true" size={18} />
                    Chat on WhatsApp
                    <ArrowUpRight
                      aria-hidden="true"
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      size={16}
                    />
                    <span className="sr-only">Opens in a new tab</span>
                  </a>
                ) : null}
              </div>
              <p className="mt-5 text-xs leading-5 text-brand-navy/55">
                {contactContent.illustrativeImageNote}
              </p>
            </div>
        </div>
      </section>

      <section
        aria-labelledby="contact-map-title"
        className="bg-brand-ivory px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(16rem,0.72fr)_minmax(0,1.28fr)] lg:items-center lg:gap-14">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-orange sm:text-sm">
              Our location
            </p>
            <h2
              className="mt-3 font-sans text-3xl font-bold leading-tight tracking-[-0.035em] text-brand-navy sm:text-4xl"
              id="contact-map-title"
            >
              Explore Abuja
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
              Shepherd View Properties is based in Abuja, FCT. This map shows
              the city area only; the company&apos;s exact office address has
              not yet been confirmed.
            </p>
            <p className="mt-4 inline-flex items-start gap-2 text-sm leading-6 text-brand-navy">
              <MapPin
                aria-hidden="true"
                className="mt-1 shrink-0 text-brand-orange"
                size={17}
              />
              <span>
                Abuja, Federal Capital Territory, Nigeria
                {hasConfiguredAddress ? (
                  <span className="mt-1 block">{site.office.address.value}</span>
                ) : null}
              </span>
            </p>
            <a
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-brand-navy underline decoration-brand-orange underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
              href="https://www.openstreetmap.org/search?query=Abuja%2C%20Nigeria"
              rel="noopener noreferrer"
              target="_blank"
            >
              Open Abuja on OpenStreetMap
              <ArrowUpRight aria-hidden="true" size={16} />
              <span className="sr-only">Opens in a new tab</span>
            </a>
          </div>
          <ContactMap />
        </div>
      </section>
    </>
  );
}
