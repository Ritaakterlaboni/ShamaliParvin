"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Award, Maximize2, X } from "lucide-react";
import { AWARDS } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";

export default function AwardsSection() {
  const [selectedAward, setSelectedAward] = useState(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedAward(null);
      }
    };

    if (selectedAward) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedAward]);

  return (
    <section
      id="awards"
      className="scroll-mt-24 border-t border-[#E5DFD5] py-20 dark:border-[#272A33] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
              04 / Awards &amp; Certifications
            </p>
            <h2 className="section-title section-title-manrope mt-3 text-3xl text-[#141413] dark:text-[#F4F1EA] sm:text-4xl lg:text-5xl">
              Recognized credentials &amp; platform certifications.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5A5751] dark:text-[#A29E95] sm:text-base">
            Verified marketing, analytics, and ad-platform credentials supporting disciplined campaign execution.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {AWARDS.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E5DFD5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C85A32]/50 hover:shadow-xl dark:border-[#272A33] dark:bg-[#15171C] dark:hover:border-[#E87A54]/50">
                <button
                  type="button"
                  onClick={() => setSelectedAward(item)}
                  aria-label={`Inspect ${item.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1ECE4] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C85A32] dark:bg-[#1E2128] dark:focus-visible:outline-[#E87A54]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="button-primary absolute right-3 bottom-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>View</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C85A32] dark:text-[#E87A54]">
                        <Award className="h-3.5 w-3.5" />
                        <span>{item.badge}</span>
                      </span>
                      <span className="text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="mt-3 section-title-manrope text-xl font-semibold leading-snug text-[#141413] dark:text-[#F4F1EA]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5A5751] dark:text-[#A29E95]">
                      {item.issuer}
                    </p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedAward && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="award-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedAward(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#E5DFD5] bg-[#FAF8F5] shadow-2xl dark:border-[#272A33] dark:bg-[#15171C]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedAward(null)}
              aria-label="Close certificate preview"
              className="button-icon button-icon-overlay absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-[#F1ECE4] dark:bg-[#1E2128]">
              <Image
                src={selectedAward.image}
                alt={selectedAward.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>

            <div className="border-t border-[#E5DFD5] p-6 dark:border-[#272A33]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C85A32] dark:text-[#E87A54]">
                {selectedAward.badge} · {selectedAward.year}
              </p>
              <h3
                id="award-modal-title"
                className="mt-1.5 section-title-manrope text-2xl font-semibold text-[#141413] dark:text-[#F4F1EA]"
              >
                {selectedAward.title}
              </h3>
              <p className="mt-1 text-sm text-[#5A5751] dark:text-[#A29E95]">
                {selectedAward.issuer}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
