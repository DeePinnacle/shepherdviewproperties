"use client";

import Image from "next/image";
import { Building2 } from "lucide-react";
import { useState } from "react";

interface ProjectPortfolioPhotoProps {
  alt: string;
  fallbackLabel: string;
  sizes: string;
  src: string;
}

export default function ProjectPortfolioPhoto({
  alt,
  fallbackLabel,
  sizes,
  src,
}: Readonly<ProjectPortfolioPhotoProps>) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <div
        aria-label={alt || fallbackLabel}
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-brand-ivory text-center text-brand-navy/70"
        role="img"
      >
        <Building2 aria-hidden="true" size={34} strokeWidth={1.4} />
        <span className="text-sm font-semibold">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      fill
      onError={() => setImageFailed(true)}
      sizes={sizes}
      src={src}
    />
  );
}
