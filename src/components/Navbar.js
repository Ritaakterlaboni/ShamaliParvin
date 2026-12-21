"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Home", href: "/#hero", id: "hero" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "Portfolio", href: "/#portfolio", id: "portfolio" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const menuButtonRef = useRef(null);
  const mobileNavigationRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["hero", "about", "services", "portfolio", "awards", "experience", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const closeOnOutsidePointer = (event) => {
      const target = event.target;
      if (
        mobileNavigationRef.current?.contains(target) ||
        menuButtonRef.current?.contains(target)
      ) {
        return;
      }

      setMobileOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const closeMenuOnDesktop = (event) => {
      if (event.matches) setMobileOpen(false);
    };

    desktopQuery.addEventListener("change", closeMenuOnDesktop);
    return () => desktopQuery.removeEventListener("change", closeMenuOnDesktop);
  }, []);

  const scrollToSection = (event, id) => {
    setMobileOpen(false);
    document.body.style.overflow = "";

    if (pathname !== "/") return;

    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    const headerOffset = 84;
    const top =
      id === "hero"
        ? 0
        : target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: "smooth",
    });

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", id === "hero" ? "/" : `/#${id}`);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E5DFD5]/85 bg-[#FAF8F5]/90 py-3 shadow-xs backdrop-blur-xl dark:border-[#272A33]/85 dark:bg-[#0C0D10]/90"
          : "bg-[#FAF8F5]/60 py-4 backdrop-blur-md dark:bg-[#0C0D10]/60 border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/#hero"
          className="group inline-flex items-center gap-3 text-lg font-semibold tracking-tight text-[#141413] dark:text-[#F4F1EA]"
          onClick={(e) => scrollToSection(e, "hero")}
        >
          <BrandLogo size={38} showRing={false} showTooltip={false} />
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight">Shamali Parvin</span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5A5751] dark:text-[#A29E95]">
              Digital Marketing
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === "/" && activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A32] ${
                  isActive
                    ? "bg-[#141413] text-[#FAF8F5] hover:bg-[#C85A32] hover:text-white dark:bg-[#F4F1EA] dark:text-[#0C0D10] dark:hover:bg-[#E87A54] dark:hover:text-[#0C0D10]"
                    : "text-[#5A5751] hover:bg-[#F1ECE4] hover:text-[#141413] dark:text-[#A29E95] dark:hover:bg-[#1E2128] dark:hover:text-[#F4F1EA]"
                }`}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle className="shrink-0" />

          <Link
            href="/#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="button-primary hidden items-center gap-1.5 px-4 py-2.5 text-sm font-medium shadow-xs sm:inline-flex"
          >
            <span>Book Strategy Call</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="button-icon inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full backdrop-blur-md lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        ref={mobileNavigationRef}
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`absolute inset-x-0 top-full z-50 flex flex-col justify-between bg-[#FAF8F5]/98 px-6 py-8 backdrop-blur-2xl transition-[max-height,opacity,transform] duration-300 ease-out dark:bg-[#0C0D10]/98 lg:hidden ${
          mobileOpen
            ? "pointer-events-auto max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 overflow-hidden -translate-y-4 opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === "/" && activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`flex items-center border-b border-[#E5DFD5] py-4 text-xl font-medium tracking-tight transition-colors duration-200 active:bg-[#E5DFD5] dark:border-[#272A33] dark:active:bg-[#272A33] ${
                  isActive
                    ? "bg-[#F1ECE4] text-[#C85A32] hover:bg-[#E5DFD5] dark:bg-[#1E2128] dark:text-[#E87A54] dark:hover:bg-[#272A33]"
                    : "text-[#141413] hover:bg-[#F1ECE4] hover:text-[#C85A32] dark:text-[#F4F1EA] dark:hover:bg-[#1E2128] dark:hover:text-[#E87A54]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-8 space-y-4 border-t border-[#E5DFD5] pt-6 dark:border-[#272A33]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5A5751] dark:text-[#A29E95]">
            Digital Marketing &amp; Growth Consulting
          </p>
          <Link
            href="/#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="button-primary flex w-full items-center justify-center gap-2 px-6 py-3.5 text-base font-medium"
          >
            <span>Book Strategy Call</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
