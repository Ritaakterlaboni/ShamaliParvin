"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  TrendingUp,
} from "lucide-react";
import { HERO_SLIDES } from "@/data/portfolio";

const SLIDE_DURATION = 5500;

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="hero"
      className="relative flex min-h-[94vh] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle Architectural & Analytics Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(200,90,50,0.10),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(45,90,76,0.09),transparent_46%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(232,122,84,0.13),transparent_48%),radial-gradient(circle_at_bottom_left,rgba(110,184,159,0.10),transparent_46%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(20,20,19,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,20,19,0.04)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)] dark:opacity-[0.25] dark:[background-image:linear-gradient(to_right,rgba(244,241,234,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,241,234,0.06)_1px,transparent_1px)]"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Introduction */}
        <div className="animate-hero-intro order-1 flex flex-col items-start lg:order-1 lg:col-span-6 lg:pr-8">
          <p className="section-eyebrow mb-4 text-[#C85A32] dark:text-[#E87A54]">
            Hello, I&apos;m
          </p>

          <h1 className="section-title-manrope text-5xl font-semibold leading-[1.06] tracking-tight text-[#141413] dark:text-[#F4F1EA] sm:text-6xl lg:text-7xl">
            Shamali <span className="text-[#C85A32] dark:text-[#E87A54]">Parvin.</span>
          </h1>

          <h2 className="mt-5 text-lg font-semibold tracking-tight text-[#2D5A4C] dark:text-[#6EB89F] sm:text-xl">
            Digital Marketing Expert
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A5751] dark:text-[#A29E95] sm:text-lg">
            I turn SEO, social media, and Google Ads into measurable growth. I help businesses build a strong online presence, reach the right audience, and attract more customers through smart digital marketing strategies.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/#services"
              className="button-primary group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold shadow-sm hover:-translate-y-0.5 hover:shadow-md"
            >
              <span>Explore My Services</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/#contact"
              className="button-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold shadow-sm hover:-translate-y-0.5 hover:shadow-md"
            >
              <span>Contact Me</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Layered Growth Showcase & Floating Telemetry Cards */}
        <div className="order-2 relative lg:order-2 lg:col-span-6">
          {/* Top-Left Floating Signal Pill */}
          <div className="animate-float-slow pointer-events-none absolute -top-4 -left-3 z-30 hidden items-center gap-2.5 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5]/95 px-4 py-2.5 shadow-lg backdrop-blur-md dark:border-[#272A33] dark:bg-[#15171C]/95 sm:inline-flex">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#2D5A4C]/12 text-[#2D5A4C] dark:bg-[#6EB89F]/15 dark:text-[#6EB89F]">
              <Activity className="h-4 w-4" />
            </span>
            <div className="text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5751] dark:text-[#A29E95]">
                Attribution Layer
              </p>
              <p className="text-xs font-semibold text-[#141413] dark:text-[#F4F1EA]">
                GA4 · sGTM · Meta CAPI
              </p>
            </div>
          </div>

          {/* Main Showcase Frame */}
          <div className="relative overflow-hidden rounded-3xl border border-[#E5DFD5] bg-[#F1ECE4] shadow-2xl dark:border-[#272A33] dark:bg-[#15171C]">
            <div className="relative aspect-[16/11] w-full sm:aspect-[16/10]">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                      isActive ? "z-10 opacity-100" : "z-0 opacity-0"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={`object-cover ${isActive ? "animate-ken-burns" : ""}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C0D10]/85 via-[#0C0D10]/20 to-transparent" />
                  </div>
                );
              })}

              {/* Overlay Caption */}
              <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-7">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                  {currentSlide.eyebrow}
                </span>
                <p className="mt-2.5 max-w-md section-title-manrope text-xl font-semibold leading-snug text-white sm:text-2xl">
                  {currentSlide.headline}
                </p>
                <p className="mt-1.5 max-w-md text-xs text-white/80 sm:text-sm">
                  {currentSlide.caption}
                </p>
              </div>

              {/* Top-Right Pause/Play & Counter */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-md">
                  0{activeIndex + 1} / 0{HERO_SLIDES.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Resume hero slideshow" : "Pause hero slideshow"}
                  className="button-icon button-icon-overlay inline-flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-md"
                >
                  {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            {/* Bottom Slider Controls Bar */}
            <div className="flex items-center justify-between border-t border-[#E5DFD5] bg-white/95 px-4 py-3 backdrop-blur-md dark:border-[#272A33] dark:bg-[#15171C]/95 sm:px-6">
              <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
                      onClick={() => setActiveIndex(index)}
                      className={`button-dot h-2 rounded-full ${
                        isActive ? "w-8" : "w-2"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="button-icon inline-flex h-8 w-8 items-center justify-center rounded-full"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="button-icon inline-flex h-8 w-8 items-center justify-center rounded-full"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom-Right Floating Growth Card */}
          <div className="animate-float-delayed pointer-events-none absolute -right-3 -bottom-5 z-30 hidden items-center gap-3 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5]/95 px-4 py-3 shadow-lg backdrop-blur-md dark:border-[#272A33] dark:bg-[#15171C]/95 sm:inline-flex">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#C85A32]/12 text-[#C85A32] dark:bg-[#E87A54]/15 dark:text-[#E87A54]">
              <TrendingUp className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A5751] dark:text-[#A29E95]">
                Growth Channels
              </p>
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#141413] dark:text-[#F4F1EA]">
                <span>SEO · Google Ads · Shopify</span>
                <BarChart3 className="h-3.5 w-3.5 text-[#2D5A4C] dark:text-[#6EB89F]" />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#stats"
        aria-label="Scroll to Performance Snapshot"
        className="button-text absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] lg:inline-flex"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
