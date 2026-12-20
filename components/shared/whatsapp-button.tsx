"use client";

import { IoLogoWhatsapp } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/config/site";

const greeting = `Hello, I would like to know more about ${site.shortName}.`;
const label = `Chat with ${site.shortName} on WhatsApp`;
const whatsappNumber = site.contact.whatsapp.value.replace(/\D/g, "");
const isConfigured =
  !site.contact.whatsapp.isPlaceholder && whatsappNumber.length > 0;
const whatsappUrl = isConfigured
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(greeting)}`
  : undefined;

export default function WhatsAppButton() {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";
  const [isContactFormVisible, setIsContactFormVisible] =
    useState(isContactPage);

  useEffect(() => {
    if (!isContactPage) {
      return;
    }

    const contactForm = document.getElementById("contact-form");
    if (!contactForm) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setIsContactFormVisible(
          entries.some((entry) => entry.isIntersecting),
        );
      },
      { threshold: 0 },
    );
    observer.observe(contactForm);

    return () => observer.disconnect();
  }, [isContactPage]);

  if (
    pathname.startsWith("/properties/") ||
    (isContactPage && isContactFormVisible)
  ) {
    return null;
  }

  if (!whatsappUrl) {
    return (
      <button
        className="whatsapp-float"
        type="button"
        disabled
        title="Contact number not yet configured"
        aria-label={label}
      >
        <IoLogoWhatsapp aria-hidden="true" size={27} />
      </button>
    );
  }

  return (
    <a
      className="whatsapp-float"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <IoLogoWhatsapp aria-hidden="true" size={27} />
    </a>
  );
}
