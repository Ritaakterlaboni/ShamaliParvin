import { EXPERIENCE, TOOLKIT } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-[#E5DFD5] bg-[#F1ECE4]/55 py-20 dark:border-[#272A33] dark:bg-[#121419] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Experience Timeline */}
          <ScrollReveal className="lg:col-span-7">
            <p className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
              05 / Experience
            </p>
            <h2 className="section-title mt-3 text-3xl text-[#141413] dark:text-[#F4F1EA] sm:text-4xl">
              Roles &amp; growth partnerships across digital brands.
            </h2>

            <div className="mt-10 space-y-6">
              {EXPERIENCE.map((item) => (
                <article
                  key={item.period}
                  className="rounded-3xl border border-[#E5DFD5] bg-[#FAF8F5] p-6 transition-colors hover:border-[#C85A32]/50 dark:border-[#272A33] dark:bg-[#15171C] dark:hover:border-[#E87A54]/50 sm:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#C85A32]/10 px-3 py-1 text-xs font-semibold text-[#C85A32] dark:bg-[#E87A54]/15 dark:text-[#E87A54]">
                      {item.period}
                    </span>
                    <span className="text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
                      {item.location}
                    </span>
                  </div>

                  <h3 className="mt-4 section-title-manrope text-2xl font-semibold text-[#141413] dark:text-[#F4F1EA]">
                    {item.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#2D5A4C] dark:text-[#6EB89F]">
                    {item.company}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5751] dark:text-[#A29E95] sm:text-base">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </ScrollReveal>

          {/* Marketing Stack & Platforms */}
          <ScrollReveal delay={120} className="lg:col-span-5">
            <p className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
              Marketing Stack
            </p>
            <h2 className="section-title mt-3 text-3xl text-[#141413] dark:text-[#F4F1EA] sm:text-4xl">
              Digital Marketing Platforms &amp; growth tools.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 ">
              {TOOLKIT.map((group) => (
                <div
                  key={group.group}
                  className="rounded-3xl border border-[#E5DFD5] bg-[#FAF8F5] p-6 dark:border-[#272A33] dark:bg-[#15171C] hover:border-[#E87A54]/50 dark:hover:border-[#E87A54]/50"
                >
                  <h3 className="section-title-manrope text-xl font-semibold text-[#141413] dark:text-[#F4F1EA]">
                    {group.group}
                  </h3>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {group.items.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[#E5DFD5] bg-white px-3 py-1.5 text-xs font-semibold text-[#141413] dark:border-[#272A33] dark:bg-[#1E2128] dark:text-[#F4F1EA]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
