"use client";

import { IoLogoWhatsapp } from "react-icons/io5";
import { usePathname } from "next/navigation";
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

  if (pathname.startsWith("/properties/")) {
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
        aria-description="Contact number not yet configured"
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
