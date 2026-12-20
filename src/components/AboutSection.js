import Image from "next/image";
import { CheckCircle2, MapPin } from "lucide-react";
import { ABOUT_DATA, SITE_META } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-[#E5DFD5] py-20 dark:border-[#272A33] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait */}
          <ScrollReveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-[#E5DFD5] bg-[#F1ECE4] shadow-lg dark:border-[#272A33] dark:bg-[#15171C]">
                <Image
                  src={ABOUT_DATA.portrait}
                  alt={ABOUT_DATA.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  unoptimized
                  className="object-cover"
                />
              </div>

              <div className="animate-float-slow absolute -right-3 -bottom-4 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5]/95 px-4 py-3 shadow-md backdrop-blur-md dark:border-[#272A33] dark:bg-[#15171C]/95 sm:-right-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#141413] dark:text-[#F4F1EA]">
                  <MapPin className="h-3.5 w-3.5 text-[#C85A32] dark:text-[#E87A54]" />
                  <span>{SITE_META.location}</span>
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-[#5A5751] dark:text-[#A29E95]">
                  SEO · Paid Media · Server-Side Analytics
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Narrative & Principles */}
          <ScrollReveal delay={120} className="lg:col-span-7">
            <p className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
              01 / About Me
            </p>
            <h2 className="section-title section-title-manrope mt-3 text-3xl text-[#141413] dark:text-[#F4F1EA] sm:text-4xl lg:text-5xl">
              Data-backed marketing paired with{" "}
              <span className=" text-[#C85A32] dark:text-[#E87A54]">conversion</span>{" "}
              discipline.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#141413]/90 dark:text-[#F4F1EA]/90 sm:text-lg">
              {ABOUT_DATA.intro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5A5751] dark:text-[#A29E95]">
              {ABOUT_DATA.story}
            </p>

            {/* Principles */}
            <ul className="mt-8 space-y-3 border-t border-[#E5DFD5] pt-7 dark:border-[#272A33]">
              {ABOUT_DATA.principles.map((principle) => (
                <li
                  key={principle}
                  className="flex items-start gap-3 text-sm font-medium text-[#141413] dark:text-[#F4F1EA] sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5A4C] dark:text-[#6EB89F]" />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
