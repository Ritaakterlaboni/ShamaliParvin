"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  Layers,
  Mail,
  X,
} from "lucide-react";
import { PORTFOLIO_CATEGORIES, PROJECTS } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";

const AUTO_SLIDE_DELAY = 5000;
const MAX_SLIDES_PER_VIEW = 3;

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(1);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const isAnimatingRef = useRef(false);
  const queuedMovesRef = useRef([]);
  const transitionFrameRef = useRef(null);
  const slidesPerViewRef = useRef(1);
  const projectCountRef = useRef(PROJECTS.length);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) =>
          project.filterClasses.split(/\s+/).includes(`cat-${activeFilter}`)
        );
  const projectCount = filteredProjects.length;
  const visibleCount = Math.max(1, Math.min(slidesPerView, projectCount));
  const loopable = projectCount > 1;
  const cloneCount = loopable
    ? Math.min(MAX_SLIDES_PER_VIEW, projectCount)
    : 0;
  const currentIndex =
    activeIndex === projectCount
      ? 0
      : activeIndex === -1
        ? projectCount - 1
        : activeIndex;
  const originalSlides = filteredProjects.map((project, index) => ({
    project,
    index,
    clone: null,
  }));
  const trackSlides = loopable
    ? [
        ...originalSlides.slice(-cloneCount).map((slide) => ({ ...slide, clone: "before" })),
        ...originalSlides,
        ...originalSlides.slice(0, cloneCount).map((slide) => ({ ...slide, clone: "after" })),
      ]
    : originalSlides;

  const resetTrack = useCallback((nextIndex = 0) => {
    isAnimatingRef.current = false;
    queuedMovesRef.current = [];
    setIsTransitionEnabled(false);
    setActiveIndex(nextIndex);

    if (transitionFrameRef.current !== null) {
      window.cancelAnimationFrame(transitionFrameRef.current);
    }
    transitionFrameRef.current = window.requestAnimationFrame(() => {
      transitionFrameRef.current = window.requestAnimationFrame(() => {
        setIsTransitionEnabled(true);
        transitionFrameRef.current = null;
      });
    });
  }, []);

  useEffect(() => {
    const updateSlidesPerView = () => {
      const nextSlidesPerView =
        window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
      if (slidesPerViewRef.current === nextSlidesPerView) return;

      slidesPerViewRef.current = nextSlidesPerView;
      const nextIndex =
        activeIndex < 0
          ? Math.max(0, projectCountRef.current - 1)
          : activeIndex >= projectCountRef.current
            ? 0
            : activeIndex;
      resetTrack(nextIndex);
      setSlidesPerView(nextSlidesPerView);
    };

    updateSlidesPerView();
    window.addEventListener("resize", updateSlidesPerView, { passive: true });
    return () => window.removeEventListener("resize", updateSlidesPerView);
  }, [activeIndex, resetTrack]);

  useEffect(
    () => () => {
      if (transitionFrameRef.current !== null) {
        window.cancelAnimationFrame(transitionFrameRef.current);
      }
      queuedMovesRef.current = [];
      isAnimatingRef.current = false;
    },
    []
  );

  const moveSlide = useCallback(
    (direction) => {
      if (!loopable) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setActiveIndex((index) => {
          const normalizedIndex =
            index === projectCount
              ? 0
              : index === -1
                ? projectCount - 1
                : index;
          return ((normalizedIndex + direction + projectCount) % projectCount);
        });
        return;
      }

      if (isAnimatingRef.current) {
        queuedMovesRef.current.push(direction);
        return;
      }

      isAnimatingRef.current = true;
      setActiveIndex((index) => index + direction);
    },
    [loopable, projectCount]
  );

  const handleTrackTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") {
      return;
    }

    const isAfterClone = activeIndex === projectCount;
    const isBeforeClone = activeIndex === -1;
    if (isAfterClone || isBeforeClone) {
      setIsTransitionEnabled(false);
      setActiveIndex(isAfterClone ? 0 : projectCount - 1);

      if (transitionFrameRef.current !== null) {
        window.cancelAnimationFrame(transitionFrameRef.current);
      }
      transitionFrameRef.current = window.requestAnimationFrame(() => {
        transitionFrameRef.current = window.requestAnimationFrame(() => {
          setIsTransitionEnabled(true);
          transitionFrameRef.current = window.requestAnimationFrame(() => {
            const queuedDirection = queuedMovesRef.current.shift();
            transitionFrameRef.current = null;
            if (queuedDirection === undefined) {
              isAnimatingRef.current = false;
            } else {
              setActiveIndex((index) => index + queuedDirection);
            }
          });
        });
      });
      return;
    }

    const queuedDirection = queuedMovesRef.current.shift();
    if (queuedDirection === undefined) {
      isAnimatingRef.current = false;
    } else {
      setActiveIndex((index) => index + queuedDirection);
    }
  };

  useEffect(() => {
    if (selectedProject || !loopable) {
      return;
    }

    const timer = window.setTimeout(() => {
      moveSlide(1);
    }, AUTO_SLIDE_DELAY);

    return () => window.clearTimeout(timer);
  }, [activeIndex, loopable, moveSlide, selectedProject]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  const handleFilterClick = (category) => {
    const nextProjects =
      category.key === "all"
        ? PROJECTS
        : PROJECTS.filter((project) =>
            project.filterClasses.split(/\s+/).includes(`cat-${category.key}`)
          );
    projectCountRef.current = nextProjects.length;
    setActiveFilter(category.key);
    resetTrack();
  };

  return (
    <section
      id="portfolio"
      className="scroll-mt-24 border-t border-[#E5DFD5] py-20 dark:border-[#272A33] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
              03 / Selected Portfolio
            </p>
            <h2 className="section-title section-title-manrope mt-3 text-3xl text-[#141413] dark:text-[#F4F1EA] sm:text-4xl lg:text-5xl">
              Growth campaigns, Shopify funnels &amp; tracking systems.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter portfolio projects by category"
            className="flex flex-wrap gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeFilter === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => handleFilterClick(category)}
                  aria-pressed={isActive}
                  className={`button-toggle rounded-full px-4 py-2 text-xs font-semibold sm:text-sm ${
                    isActive ? "shadow-xs" : ""
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div
          className="mt-10"
          aria-roledescription="carousel"
          aria-label="Selected portfolio projects"
        >
          <div className="mb-5 flex items-center justify-between gap-4">
            <p className="text-xs font-semibold text-[#5A5751] dark:text-[#A29E95]" aria-live="polite">
              Showing {filteredProjects.length ? currentIndex + 1 : 0}–
              {Math.min(currentIndex + visibleCount, filteredProjects.length)} of{" "}
              {filteredProjects.length} projects
            </p>
          </div>

          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => moveSlide(-1)}
              disabled={!loopable}
              aria-label="Previous portfolio projects"
              className="button-icon inline-flex h-9 w-9 items-center justify-center rounded-full"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <div className="min-w-0 overflow-hidden">
            <div
              onTransitionEnd={handleTrackTransitionEnd}
              data-columns={Math.min(MAX_SLIDES_PER_VIEW, projectCount)}
              className={`portfolio-track flex items-stretch gap-7 ${
                isTransitionEnabled
                  ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "transition-none"
              } motion-reduce:transition-none`}
              style={{
                "--portfolio-offset": `${cloneCount + activeIndex}`,
              }}
            >
          {trackSlides.map(({ project, index, clone }) => (
            <article
              key={`${project.slug}-${clone ?? "original"}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${filteredProjects.length}`}
              className="portfolio-slide group flex min-h-[38.8125rem] min-w-0 shrink-0 flex-col overflow-hidden rounded-3xl border border-[#E5DFD5] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C85A32]/50 hover:shadow-xl md:min-h-[37.5625rem] lg:min-h-[36.75rem] dark:border-[#272A33] dark:bg-[#15171C] dark:hover:border-[#E87A54]/50"
            >
              {/* Image Preview */}
              <div className="relative isolate aspect-[4/3] w-full overflow-hidden bg-[#F1ECE4] dark:bg-[#1E2128]">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.categoryLabel}`}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="block h-full w-full object-cover"
                />

                {/* Hover Quick Actions */}
                <div
                  aria-hidden="true"
                  className="portfolio-image-scrim pointer-events-none absolute inset-0 bg-[#0C0D10]/30 bg-gradient-to-t from-[#0C0D10]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100"
                />

                <div className="portfolio-image-overlay absolute inset-0 box-border flex items-end justify-between p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-[374px]:flex-col max-[374px]:items-stretch max-[374px]:justify-end max-[374px]:gap-1">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="button-outline inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold shadow-sm"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Quick View</span>
                  </button>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="button-primary inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C85A32] dark:text-[#E87A54]">
                      {project.categoryLabel}
                    </span>
                    <span className="text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-2 line-clamp-3 section-title-manrope text-2xl font-semibold leading-snug text-[#141413] dark:text-[#F4F1EA]">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[#C85A32] dark:hover:text-[#E87A54]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 line-clamp-4 text-sm leading-relaxed text-[#5A5751] dark:text-[#A29E95]">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E5DFD5] pt-4 dark:border-[#272A33]">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#F1ECE4] px-2.5 py-0.5 text-[11px] font-semibold text-[#141413] dark:bg-[#1E2128] dark:text-[#F4F1EA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="button-text inline-flex items-center gap-1 text-xs font-semibold"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
            </div>
            </div>

            <button
              type="button"
              onClick={() => moveSlide(1)}
              disabled={!loopable}
              aria-label="Next portfolio projects"
              className="button-icon inline-flex h-9 w-9 items-center justify-center rounded-full"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Project Quick-View Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E5DFD5] bg-[#FAF8F5] shadow-2xl dark:border-[#272A33] dark:bg-[#15171C]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="button-icon button-icon-overlay absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-[#F1ECE4] dark:bg-[#1E2128]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#C85A32]/12 px-3 py-1 text-xs font-semibold text-[#C85A32] dark:bg-[#E87A54]/15 dark:text-[#E87A54]">
                  {selectedProject.categoryLabel}
                </span>
                <span className="text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
                  {selectedProject.client} · {selectedProject.year}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 section-title-manrope text-3xl font-semibold text-[#141413] dark:text-[#F4F1EA] sm:text-4xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#5A5751] dark:text-[#A29E95]">
                {selectedProject.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 rounded-2xl border border-[#E5DFD5] bg-white p-4 dark:border-[#272A33] dark:bg-[#0C0D10] sm:grid-cols-3">
                {selectedProject.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="section-title-manrope text-2xl font-semibold text-[#141413] dark:text-[#F4F1EA]">
                      {metric.value}
                    </p>
                    <p className="text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#141413] dark:text-[#F4F1EA]">
                    Challenge
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A5751] dark:text-[#A29E95]">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#141413] dark:text-[#F4F1EA]">
                    Strategy &amp; Execution
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A5751] dark:text-[#A29E95]">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[#F1ECE4] px-3 py-1 text-xs font-semibold text-[#141413] dark:bg-[#1E2128] dark:text-[#F4F1EA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5DFD5] pt-6 dark:border-[#272A33]">
                <Link
                  href={`/projects/${selectedProject.slug}`}
                  onClick={() => setSelectedProject(null)}
                  className="button-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                >
                  <span>Read Full Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <div className="flex items-center gap-3">
                  <Link
                    href="/#services"
                    onClick={() => setSelectedProject(null)}
                    className="button-outline inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Related Services</span>
                  </Link>
                  <Link
                    href="/#contact"
                    onClick={() => setSelectedProject(null)}
                    className="button-outline inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Inquire</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
