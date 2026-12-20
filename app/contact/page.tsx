import type { Metadata } from "next";
import ContactExperience from "@/components/sections/contact-experience";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Shepherd View Properties in Abuja to discuss property options, investment inquiries, inspections and property management.",
};

export default function ContactPage() {
  return (
    <>
      <a className="skip-link" href="#contact-title">
        Skip to contact section
      </a>
      <main>
        <ContactExperience />
      </main>
    </>
  );
}
