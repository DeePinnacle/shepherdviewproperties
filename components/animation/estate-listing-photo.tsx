"use client";

import Image from "next/image";
import { Building2 } from "lucide-react";
import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/animation/gsap";
import type { EstatePropertyListing } from "@/features/estates/types/homepage-estate";

export default function EstateListingPhoto({
  listing,
}: Readonly<{
  listing: EstatePropertyListing;
}>) {
  const imageFrameRef = useRef<HTMLDivElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useGSAP(
    () => {
      const image = imageFrameRef.current?.querySelector("img");
      if (!image || imageFailed) {
        return;
      }

      const matchMedia = gsap.matchMedia();

      matchMedia.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(image, { scale: 1 });
      });

      matchMedia.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          image,
          { scale: 1.04 },
          {
            scale: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: image,
              start: "top 92%",
              once: true,
            },
          },
        );
      });

      return () => matchMedia.revert();
    },
    { dependencies: [imageFailed], revertOnUpdate: true, scope: imageFrameRef },
  );

  return (
    <div
      className="relative aspect-[4/3] overflow-hidden bg-brand-ivory"
      ref={imageFrameRef}
    >
      {!imageFailed ? (
        <Image
          alt=""
          className="object-cover"
          fill
          onError={() => setImageFailed(true)}
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
          src={listing.imageSrc}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-brand-navy/70">
          <Building2 aria-hidden="true" size={30} strokeWidth={1.4} />
          <span className="text-sm font-medium">Photo pending</span>
        </div>
      )}
    </div>
  );
}
