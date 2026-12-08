"use client";

import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Building2, Expand, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { EstatePropertyListing } from "@/features/estates/types/homepage-estate";

export default function PropertyDetailGallery({
  listing,
  estateName,
}: Readonly<{
  listing: EstatePropertyListing;
  estateName: string;
}>) {
  const [isOpen, setIsOpen] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const imageAlt = `Visual associated with ${listing.title} at ${estateName}.`;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [isOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative grid aspect-[4/3] min-h-64 grid-cols-1 gap-1 bg-white p-1 sm:aspect-[16/9] sm:grid-cols-[minmax(0,1fr)_7rem] lg:min-h-[25rem]">
        <div className="relative min-h-0 overflow-hidden bg-brand-ivory">
          {!imageFailed ? (
            <Image
              alt={imageAlt}
              className="object-cover"
              fill
              onError={() => setImageFailed(true)}
              priority
              sizes="(max-width: 1023px) 100vw, 60vw"
              src={listing.imageSrc}
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-brand-navy/70">
              <Building2 aria-hidden="true" size={30} strokeWidth={1.4} />
              <span className="font-heading text-2xl">Photo pending</span>
            </div>
          )}
          {!imageFailed && (
            <span className="pointer-events-none absolute left-3 top-3 bg-white/95 px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-brand-navy shadow-sm">
              Photo not verified
            </span>
          )}
          {!imageFailed && (
            <motion.button
              aria-label="View listing image"
              className="absolute inset-0 grid place-items-end justify-items-end p-3 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:p-4"
              onClick={() => setIsOpen(true)}
              ref={triggerRef}
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className="inline-flex min-h-10 items-center gap-2 bg-brand-navy/90 px-3 py-2 text-xs font-semibold">
                <Expand aria-hidden="true" size={15} />
                View photo
              </span>
            </motion.button>
          )}
        </div>

        <div
          aria-label="Additional listing photos not supplied"
          className="hidden min-h-0 grid-rows-3 gap-1 sm:grid"
          role="group"
        >
          {[1, 2, 3].map((photoNumber) => (
            <div
              aria-label={`Additional photo ${photoNumber} pending`}
              className="grid min-h-0 place-content-center gap-1 bg-brand-ivory px-2 text-center text-brand-navy/60"
              key={photoNumber}
              role="img"
            >
              <Building2
                aria-hidden="true"
                className="mx-auto"
                size={22}
                strokeWidth={1.4}
              />
              <span className="text-[0.65rem] font-medium">Photo pending</span>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            animate={{ opacity: 1 }}
            aria-label={`Listing photo: ${listing.title}`}
            aria-modal="true"
            className="fixed inset-0 z-[120] grid place-items-center bg-brand-navy/95 p-4 sm:p-8"
            initial={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setIsOpen(false);
              }
            }}
            role="dialog"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <motion.div
              animate={{ opacity: 1, scale: 1 }}
              className="relative h-[min(78svh,54rem)] w-full max-w-6xl"
              initial={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
            >
              <Image
                alt={imageAlt}
                className="object-contain"
                fill
                sizes="100vw"
                src={listing.imageSrc}
              />
              <button
                aria-label="Close enlarged listing photo"
                className="absolute right-0 top-0 grid min-h-11 min-w-11 place-items-center bg-white text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
                onClick={() => setIsOpen(false)}
                ref={closeRef}
                type="button"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
