"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Briefcase, Megaphone, Users } from "lucide-react";
import { COUNTER_STATS } from "@/data/portfolio";

const STAT_ICONS = {
  campaigns: Megaphone,
  clients: Users,
  projects: Briefcase,
  experience: Award,
};

function AnimatedNumber({ target, suffix = "", startAnimation }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!startAnimation) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const frame = window.requestAnimationFrame(() => setDisplayValue(target));
      return () => window.cancelAnimationFrame(frame);
    }

    const duration = 2000;
    let startTime = null;
    let frameId = null;

    const step = (timestamp) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out quartic curve so deceleration feels natural and unhurried
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.round(eased * target);
      setDisplayValue(current);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        setDisplayValue(target);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [startAnimation, target]);

  return (
    <span className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function StatsCounterSection() {
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setHasEntered(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasEntered(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      aria-label="Key Marketing Statistics"
      className="scroll-mt-24 border-t border-[#E5DFD5] bg-[#F1ECE4]/70 py-14 dark:border-[#272A33] dark:bg-[#121419] sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
              Performance Snapshot
            </p>
            <h2 className="section-title mt-2 text-2xl text-[#141413] dark:text-[#F4F1EA] sm:text-3xl">
              Measurable focus across channels &amp; growth stages.
            </h2>
          </div>
          <p className="text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
            Campaign impact across core growth channels
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {COUNTER_STATS.map((stat) => {
            const Icon = STAT_ICONS[stat.id] || Briefcase;
            return (
              <div
                key={stat.id}
                className="group rounded-3xl border border-[#E5DFD5] bg-[#FAF8F5] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C85A32]/50 hover:shadow-md dark:border-[#272A33] dark:bg-[#15171C] dark:hover:border-[#E87A54]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F1ECE4] text-[#C85A32] transition-colors group-hover:bg-[#C85A32] group-hover:text-white dark:bg-[#1E2128] dark:text-[#E87A54] dark:group-hover:bg-[#E87A54] dark:group-hover:text-[#0C0D10]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#2D5A4C]/50 dark:bg-[#6EB89F]/60" />
                </div>

                <p className="mt-5 section-title-manrope text-4xl font-semibold tracking-tight text-[#141413] dark:text-[#F4F1EA] sm:text-5xl">
                  <AnimatedNumber
                    target={stat.target}
                    suffix={stat.suffix}
                    startAnimation={hasEntered}
                  />
                </p>
                <p className="mt-2 text-sm font-semibold text-[#141413] dark:text-[#F4F1EA]">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-[#5A5751] dark:text-[#A29E95]">
                  {stat.sublabel}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
