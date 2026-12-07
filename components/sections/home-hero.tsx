"use client";

import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Handshake,
  House,
  Pause,
  Play,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import SiteHeader from "@/components/layout/site-header";
import PropertySearch from "@/components/sections/property-search";

const heroImages = [
  {
    src: "/images/hero/hero-slide-01.svg",
    alt: "Illustrative modern home placeholder; replace with approved property photography.",
  },
  {
    src: "/images/hero/hero-slide-02.svg",
    alt: "Illustrative residential architecture placeholder; replace with approved property photography.",
  },
  {
    src: "/images/hero/hero-slide-03.svg",
    alt: "Illustrative estate scene placeholder; replace with approved property photography.",
  },
] as const;

const subscribeToNothing = () => () => {};
const getClientMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

const trustItems = [
  {
    icon: House,
    title: "Premium Properties",
    description: "Residential · Commercial · Land",
  },
  {
    icon: ShieldCheck,
    title: "Client-focused Service",
    description: "Clear guidance through your search",
  },
  {
    icon: Handshake,
    title: "Professional Guidance",
    description: "Support for your next steps",
  },
  {
    icon: Compass,
    title: "Abuja Perspective",
    description: "Local property opportunities",
  },
] as const;

export default function HomeHero() {
  const isMounted = useSyncExternalStore(
    subscribeToNothing,
    getClientMountedSnapshot,
    getServerMountedSnapshot,
  );
  const prefersReducedMotion = useReducedMotion();
  const [rotationRequested, setRotationRequested] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 6500,
        playOnInit: false,
        stopOnFocusIn: true,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    [],
  );
  const plugins = useMemo(() => [Fade(), autoplay], [autoplay]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, plugins);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const updateSelectedIndex = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    updateSelectedIndex();
    emblaApi.on("select", updateSelectedIndex);

    return () => {
      emblaApi.off("select", updateSelectedIndex);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isMounted) {
      return;
    }

    const autoplayPlugin = emblaApi.plugins().autoplay;

    if (prefersReducedMotion === false && rotationRequested) {
      autoplayPlugin.play();
      return;
    }

    autoplayPlugin.stop();
  }, [emblaApi, isMounted, prefersReducedMotion, rotationRequested]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const autoplayIsAvailable = isMounted && prefersReducedMotion !== true;
  const autoplayIsRequested =
    autoplayIsAvailable && rotationRequested && prefersReducedMotion === false;

  return (
    <section
      className="home-hero"
      aria-label="Shepherd View Properties introduction"
      aria-roledescription="carousel"
    >
      <div className="home-hero__carousel" ref={emblaRef}>
        <div className="home-hero__track">
          {heroImages.map((image, index) => (
            <div
              className="home-hero__slide"
              key={image.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${heroImages.length}`}
              aria-hidden={index !== selectedIndex}
            >
              <Image
                className="home-hero__image"
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                preload={index === 0}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="home-hero__shade" aria-hidden="true" />
      <SiteHeader />
      <p className="home-hero__placeholder-note">
        Illustrative imagery
      </p>

      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <p className="home-hero__eyebrow">
            Premium real estate solutions in Nigeria
          </p>
          <h1 className="home-hero__title">
            Find Your
            <br />
            <span className="home-hero__title-line">
              <em>Dream</em> Property
            </span>
            <br />
            <span className="home-hero__title-italic">with Confidence</span>
          </h1>
          <p className="home-hero__description">
            From homes to prime land, Shepherd View Properties helps you
            explore property opportunities across Nigeria.
          </p>
          <div className="home-hero__actions">
            <Link
              className="home-hero__button home-hero__button--primary"
              href="/properties"
            >
              Explore Properties
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <Link
              className="home-hero__button home-hero__button--secondary"
              href="/contact"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <PropertySearch />

      <ul className="home-hero__trustbar" aria-label="Our approach">
        {trustItems.map((item) => {
          const Icon = item.icon;

          return (
            <li className="home-hero__trust-item" key={item.title}>
              <Icon
                aria-hidden="true"
                className="home-hero__trust-icon"
                size={36}
                strokeWidth={1.8}
              />
              <div>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="home-hero__scroll-cue" aria-hidden="true" />

      <div className="home-hero__carousel-controls">
        {autoplayIsAvailable && (
          <button
            className="home-hero__control"
            type="button"
            aria-label={
              autoplayIsRequested
                ? "Pause automatic slides"
                : "Play automatic slides"
            }
            aria-pressed={autoplayIsRequested}
            onClick={() => setRotationRequested((requested) => !requested)}
          >
            {autoplayIsRequested ? (
              <Pause aria-hidden="true" size={15} />
            ) : (
              <Play aria-hidden="true" size={15} />
            )}
          </button>
        )}
        <button
          className="home-hero__control"
          type="button"
          aria-label="Previous slide"
          onClick={scrollPrev}
        >
          <ChevronLeft aria-hidden="true" size={17} />
        </button>
        <span className="home-hero__counter" aria-live="off">
          {String(selectedIndex + 1).padStart(2, "0")} /{" "}
          {String(heroImages.length).padStart(2, "0")}
        </span>
        <button
          className="home-hero__control"
          type="button"
          aria-label="Next slide"
          onClick={scrollNext}
        >
          <ChevronRight aria-hidden="true" size={17} />
        </button>
      </div>
    </section>
  );
}
