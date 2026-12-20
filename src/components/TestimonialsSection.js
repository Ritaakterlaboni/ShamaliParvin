"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 border-t border-[#E5DFD5] py-20 dark:border-[#272A33] sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <ScrollReveal className="rounded-3xl border border-[#E5DFD5] bg-white p-8 shadow-sm dark:border-[#272A33] dark:bg-[#15171C] sm:p-12">
          <div className="flex items-center justify-between">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1ECE4] text-[#C85A32] dark:bg-[#1E2128] dark:text-[#E87A54]">
              <Quote className="h-5 w-5" />
            </span>
            <span className="text-xs font-semibold tabular-nums text-[#5A5751] dark:text-[#A29E95]">
              0{index + 1} / 0{TESTIMONIALS.length}
            </span>
          </div>

          <blockquote className="mt-7 section-title-manrope text-2xl font-medium leading-snug text-[#141413] dark:text-[#F4F1EA] sm:text-3xl lg:text-4xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DFD5] pt-6 dark:border-[#272A33]">
            <div>
              <p className="text-base font-semibold text-[#141413] dark:text-[#F4F1EA]">
                {current.author}
              </p>
              <p className="text-sm text-[#5A5751] dark:text-[#A29E95]">{current.title}</p>
            </div>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View testimonial ${idx + 1}`}
                  aria-pressed={idx === index}
                  onClick={() => setIndex(idx)}
                  className={`button-dot h-2 rounded-full ${idx === index ? "w-7" : "w-2"}`}
                />
              ))}

              <div className="ml-2 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="button-icon inline-flex h-9 w-9 items-center justify-center rounded-full"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="button-icon inline-flex h-9 w-9 items-center justify-center rounded-full"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
