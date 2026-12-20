import {
  BarChart3,
  Megaphone,
  SearchCheck,
  Server,
  ShoppingBag,
  Sparkles,
  Target,
} from "lucide-react";
import { SERVICES } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";

const ICON_MAP = {
  SearchCheck,
  Megaphone,
  Target,
  ShoppingBag,
  BarChart3,
  Server,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-[#E5DFD5] bg-[#F1ECE4]/55 py-20 dark:border-[#272A33] dark:bg-[#121419] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
              02 / Digital Marketing Services
            </p>
            <h2 className="section-title mt-3 text-3xl text-[#141413] dark:text-[#F4F1EA] sm:text-4xl lg:text-5xl">
              Full-funnel growth from search visibility to server-side attribution.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5A5751] dark:text-[#A29E95] sm:text-base">
            Six specialized services engineered to attract qualified buyers, lift store conversion rates, and measure every dollar accurately.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon] || Sparkles;
            return (
              <ScrollReveal key={service.id} delay={idx * 70}>
                <article className="group flex h-full flex-col justify-between rounded-3xl border border-[#E5DFD5] bg-[#FAF8F5] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C85A32]/50 hover:shadow-lg dark:border-[#272A33] dark:bg-[#15171C] dark:hover:border-[#E87A54]/50">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1ECE4] text-[#C85A32] transition-colors duration-300 group-hover:bg-[#C85A32] group-hover:text-white dark:bg-[#1E2128] dark:text-[#E87A54] dark:group-hover:bg-[#E87A54] dark:group-hover:text-[#0C0D10]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-semibold tracking-wider text-[#5A5751] dark:text-[#A29E95]">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 section-title-manrope text-2xl font-semibold leading-snug text-[#141413] dark:text-[#F4F1EA]">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A5751] dark:text-[#A29E95]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2 border-t border-[#E5DFD5] pt-5 dark:border-[#272A33]">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-[#F1ECE4] px-3 py-1 text-[11px] font-semibold text-[#141413] dark:bg-[#1E2128] dark:text-[#F4F1EA]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
