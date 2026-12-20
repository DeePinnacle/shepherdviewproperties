"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clipboard,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  UserRound,
} from "lucide-react";
import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import {
  buildInquiryWhatsAppMessage,
  inquiryTypeLabels,
  type InquiryDraft,
  type InquiryType,
} from "@/features/inquiries/whatsapp-message";
import { site } from "@/lib/config/site";
import { contactContent } from "@/lib/content/contact";

function toLocalDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getInspectionDateBounds() {
  const today = new Date();
  const firstAvailableDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const lastAvailableDate = new Date(firstAvailableDate);
  lastAvailableDate.setDate(lastAvailableDate.getDate() + 90);

  return {
    min: toLocalDateString(firstAvailableDate),
    max: toLocalDateString(lastAvailableDate),
  };
}

function isValidPhoneNumber(value: string) {
  const digits = value.replace(/\D/g, "");

  return (
    digits.length >= 8 &&
    digits.length <= 15 &&
    /^\+?[0-9\s()-]+$/.test(value)
  );
}

function isInquiryType(value: string): value is InquiryType {
  return Object.prototype.hasOwnProperty.call(inquiryTypeLabels, value);
}

function getFormValue(formData: FormData, name: string) {
  const value = formData.get(name);

  return typeof value === "string"
    ? value
        .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
        .trim()
    : "";
}

/** Validates inquiry details locally and prepares an honest WhatsApp handoff. */
export default function ContactForm() {
  const inspectionDateRef = useRef<HTMLInputElement>(null);
  const [inquiryType, setInquiryType] = useState<InquiryType>("general");
  const [preparedMessage, setPreparedMessage] = useState<string>();
  const [copyFeedback, setCopyFeedback] = useState<string>();

  const whatsappNumber = site.contact.whatsapp.value.replace(/\D/g, "");
  const whatsappUrl =
    preparedMessage &&
    !site.contact.whatsapp.isPlaceholder &&
    whatsappNumber.length > 0
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(preparedMessage)}`
      : undefined;

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    const phone = event.currentTarget.value.trim();

    event.currentTarget.setCustomValidity(
      !phone || isValidPhoneNumber(phone)
        ? ""
        : "Enter a valid phone number, including a country code if needed.",
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    if (!form.reportValidity()) {
      return;
    }

    if (inquiryType === "inspection" && inspectionDateRef.current) {
      const dateInput = inspectionDateRef.current;
      const dateBounds = getInspectionDateBounds();
      const isWithinRange =
        dateInput.value >= dateBounds.min &&
        dateInput.value <= dateBounds.max;

      dateInput.setCustomValidity(
        isWithinRange
          ? ""
          : "Choose a date within the next 90 days.",
      );
      if (!dateInput.reportValidity()) {
        return;
      }
    }

    const formData = new FormData(form);
    const draft: InquiryDraft = {
      inquiryType,
      fullName: getFormValue(formData, "fullName"),
      phone: getFormValue(formData, "phone"),
      email: getFormValue(formData, "email"),
      message: getFormValue(formData, "message"),
      preferredDate: getFormValue(formData, "preferredDate"),
      preferredTime: getFormValue(formData, "preferredTime"),
    };

    form
      .querySelector<HTMLInputElement>("#fullName")
      ?.setCustomValidity(
        draft.fullName ? "" : "Enter your name without only spaces.",
      );
    form
      .querySelector<HTMLInputElement>("#phone")
      ?.setCustomValidity(
        isValidPhoneNumber(draft.phone)
          ? ""
          : "Enter a valid phone number, including a country code if needed.",
      );
    form
      .querySelector<HTMLTextAreaElement>("#message")
      ?.setCustomValidity(
        messageRequired && draft.message.length < 10
          ? "Please include at least 10 characters."
          : "",
      );
    if (!form.reportValidity()) {
      return;
    }

    setCopyFeedback(undefined);
    setPreparedMessage(
      buildInquiryWhatsAppMessage(site.shortName, draft),
    );
  }

  async function handleCopyMessage() {
    if (!preparedMessage) {
      return;
    }

    if (!navigator.clipboard?.writeText) {
      setCopyFeedback("Copy is unavailable. Select the message above to copy it.");
      return;
    }

    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopyFeedback("Message copied.");
    } catch {
      setCopyFeedback(
        "Copy was blocked. Select the message above to copy it manually.",
      );
    }
  }

  function handleStartNewInquiry() {
    setInquiryType("general");
    setPreparedMessage(undefined);
    setCopyFeedback(undefined);
  }

  const messageRequired =
    inquiryType === "general" ||
    inquiryType === "investment" ||
    inquiryType === "management";

  return (
    <div
      className="relative z-10 order-1 w-full max-w-md bg-white p-5 shadow-[0_24px_70px_-30px_rgba(6,37,89,0.38)] sm:p-7 lg:order-2 lg:p-8"
      id="contact-form"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand-ivory text-brand-orange">
          <Send aria-hidden="true" size={20} />
        </span>
        <div>
          <h2 className="font-sans text-2xl font-bold leading-tight text-brand-navy sm:text-3xl">
            {contactContent.formTitle}
          </h2>
          <p className="mt-1 text-sm leading-5 text-muted-foreground">
            We’ll prepare a message for you to send on WhatsApp.
          </p>
        </div>
      </div>

      {preparedMessage ? (
        <div
          aria-labelledby="contact-confirmation-title"
          className="mt-6"
          role="status"
        >
          <h3
            className="font-semibold text-brand-navy"
            id="contact-confirmation-title"
          >
            Your message is ready
          </h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Continue to WhatsApp to send it to Shepherd View Properties. You’ll
            need to press Send in WhatsApp; this site does not submit or store
            your message.
          </p>
          <pre className="mt-4 max-h-48 overflow-auto whitespace-pre-wrap border border-brand-navy/10 bg-brand-ivory/50 p-4 font-sans text-sm leading-6 text-brand-navy">
            {preparedMessage}
          </pre>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {whatsappUrl ? (
              <a
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-brand-navy px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
                href={whatsappUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                Continue to WhatsApp
                <ArrowUpRight aria-hidden="true" size={17} />
                <span className="sr-only">Opens in a new tab</span>
              </a>
            ) : (
              <p className="text-sm text-muted-foreground">
                WhatsApp contact details are not yet configured.
              </p>
            )}
            <button
              className="inline-flex min-h-12 items-center justify-center gap-2 border border-brand-navy/20 px-4 py-3 text-sm font-bold text-brand-navy transition-colors hover:bg-brand-ivory focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
              onClick={handleCopyMessage}
              type="button"
            >
              <Clipboard aria-hidden="true" size={17} />
              Copy message
            </button>
          </div>
          <p aria-live="polite" className="mt-2 min-h-5 text-sm text-brand-navy">
            {copyFeedback}
          </p>
          <button
            className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-navy underline decoration-brand-orange underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
            onClick={handleStartNewInquiry}
            type="button"
          >
            Start a new inquiry
            <ArrowRight aria-hidden="true" size={16} />
          </button>
        </div>
      ) : (
        <form
          className="mt-6 space-y-4"
          onSubmit={handleSubmit}
        >
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-brand-navy"
              htmlFor="inquiryType"
            >
              What can we help with?
            </label>
            <select
              className="h-12 w-full border border-brand-navy/15 bg-white px-3 text-base text-brand-navy outline-none transition focus-visible:ring-2 focus-visible:ring-brand-orange"
              id="inquiryType"
              name="inquiryType"
              onChange={(event) => {
                const value = event.currentTarget.value;
                if (isInquiryType(value)) {
                  setInquiryType(value);
                }
              }}
              value={inquiryType}
            >
              {Object.entries(inquiryTypeLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                className="mb-1.5 block text-xs font-semibold text-brand-navy"
                htmlFor="fullName"
              >
                Your name
              </label>
              <div className="relative">
                <UserRound
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy/65"
                  size={18}
                />
                <input
                  autoComplete="name"
                  className="h-12 w-full border border-brand-navy/15 bg-white pl-10 pr-3 text-base text-brand-navy outline-none placeholder:text-muted-foreground/80 focus-visible:ring-2 focus-visible:ring-brand-orange"
                  id="fullName"
                  maxLength={80}
                  name="fullName"
                  placeholder="Your name"
                  required
                />
              </div>
            </div>

            <div>
              <label
                className="mb-1.5 block text-xs font-semibold text-brand-navy"
                htmlFor="phone"
              >
                Phone number
              </label>
              <div className="relative">
                <Phone
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy/65"
                  size={18}
                />
                <input
                  autoComplete="tel"
                  className="h-12 w-full border border-brand-navy/15 bg-white pl-10 pr-3 text-base text-brand-navy outline-none placeholder:text-muted-foreground/80 focus-visible:ring-2 focus-visible:ring-brand-orange"
                  id="phone"
                  inputMode="tel"
                  maxLength={25}
                  name="phone"
                  onChange={handlePhoneChange}
                  placeholder="+234 800 000 0000"
                  required
                  type="tel"
                  aria-describedby="phone-hint"
                />
              </div>
              <p className="sr-only" id="phone-hint">
                Enter a valid phone number with 8 to 15 digits.
              </p>
            </div>
          </div>

          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-brand-navy"
              htmlFor="email"
            >
              Email address <span className="font-normal text-muted-foreground">(optional)</span>
            </label>
            <div className="relative">
              <Mail
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy/65"
                size={18}
              />
              <input
                autoComplete="email"
                className="h-12 w-full border border-brand-navy/15 bg-white pl-10 pr-3 text-base text-brand-navy outline-none placeholder:text-muted-foreground/80 focus-visible:ring-2 focus-visible:ring-brand-orange"
                id="email"
                maxLength={254}
                name="email"
                placeholder="Email address"
                type="email"
              />
            </div>
          </div>

          {inquiryType === "inspection" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  className="mb-1.5 block text-xs font-semibold text-brand-navy"
                  htmlFor="preferredDate"
                >
                  Preferred date
                </label>
                <div className="relative">
                  <CalendarDays
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy/65"
                    size={18}
                  />
                  <input
                    className="h-12 w-full border border-brand-navy/15 bg-white pl-10 pr-3 text-base text-brand-navy outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                    id="preferredDate"
                    name="preferredDate"
                    ref={inspectionDateRef}
                    required
                    type="date"
                  />
                </div>
              </div>
              <div>
                <label
                  className="mb-1.5 block text-xs font-semibold text-brand-navy"
                  htmlFor="preferredTime"
                >
                  Preferred time
                </label>
                <input
                  className="h-12 w-full border border-brand-navy/15 bg-white px-3 text-base text-brand-navy outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                  id="preferredTime"
                  name="preferredTime"
                  required
                  type="time"
                />
              </div>
            </div>
          ) : null}

          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-brand-navy"
              htmlFor="message"
            >
              Your message
              {messageRequired ? (
                <span aria-hidden="true"> *</span>
              ) : (
                <span className="font-normal text-muted-foreground"> (optional)</span>
              )}
            </label>
            <div className="relative">
              <MessageSquareText
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 text-brand-navy/65"
                size={18}
              />
              <textarea
                aria-describedby={messageRequired ? "message-hint" : undefined}
                className="min-h-28 w-full resize-y border border-brand-navy/15 bg-white py-3 pl-10 pr-3 text-base leading-6 text-brand-navy outline-none placeholder:text-muted-foreground/80 focus-visible:ring-2 focus-visible:ring-brand-orange"
                id="message"
                maxLength={1000}
                minLength={messageRequired ? 10 : undefined}
                name="message"
                placeholder="How can we help?"
                required={messageRequired}
                rows={3}
              />
            </div>
            {messageRequired ? (
              <p className="mt-1 text-xs text-muted-foreground" id="message-hint">
                Please include at least 10 characters.
              </p>
            ) : null}
          </div>

          <button
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 bg-brand-navy px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange"
            type="submit"
          >
            Send message
            <ArrowRight
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-1"
              size={17}
            />
          </button>
          <p className="text-center text-xs leading-5 text-muted-foreground">
            Nothing is sent until you continue to WhatsApp.
          </p>
        </form>
      )}
    </div>
  );
}
