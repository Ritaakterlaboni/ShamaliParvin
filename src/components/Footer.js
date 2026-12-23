
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Portfolio", href: "/#portfolio" },
    { label: "Experience", href: "/#experience" },
  ];

  return (
    <footer className="border-t border-[#E5DFD5] bg-[#FAF8F5] py-12 dark:border-[#272A33] dark:bg-[#0C0D10]">

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="grid grid-cols-1 gap-y-9 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-[1.8fr_0.8fr_0.8fr_0.6fr] lg:gap-x-6">

          {/* First Column - Brand */}
          <div className="flex flex-col items-start">

            <div className="flex items-center gap-3">
              <Link href="/#hero" aria-label="Back to Home">
                <BrandLogo size={42} />
              </Link>

              <div>
                <p className="section-title-manrope text-xl font-semibold text-[#141413] dark:text-[#F4F1EA]">
                  {SITE_META.name}
                </p>

                <p className="mt-0.5 text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
                  Digital Marketing
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-xs text-sm leading-6 text-[#5A5751] dark:text-[#A29E95]">
              Helping businesses grow with smart digital marketing,
              creative strategies, and data-driven solutions.
            </p>

            <p className="mt-6 text-xs text-[#5A5751] dark:text-[#A29E95]">
              © {year} {SITE_META.name}. All rights reserved.
            </p>

          </div>

          {/* Second Column - Quick Links */}
          <div>

            <h3 className="mb-4 text-sm font-bold text-[#141413] dark:text-[#F4F1EA]">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs font-semibold text-[#5A5751] transition hover:text-[#C85A32] dark:text-[#A29E95] dark:hover:text-[#E87A54]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

          </div>

          {/* Third Column - Social Links */}
          <div>

            <h3 className="mb-4 text-sm font-bold text-[#141413] dark:text-[#F4F1EA]">
              Follow Me
            </h3>

            <ul className="flex flex-col gap-3">
              {SITE_META.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-semibold text-[#5A5751] transition hover:text-[#C85A32] dark:text-[#A29E95] dark:hover:text-[#E87A54]"
                  >
                    {social.label}
                    <ArrowUp className="ml-1 h-3 w-3 rotate-45" />
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* Fourth Column - Explore More */}
          <div className="flex flex-col items-start lg:items-end">

            <h3 className="mb-4 text-sm font-bold text-[#141413] dark:text-[#F4F1EA]">
              Explore More
            </h3>

            <p className="mb-4 max-w-[180px] text-xs leading-6 text-[#5A5751] dark:text-[#A29E95] lg:text-right">
              Discover my work, explore my services, and let's
              create something great together.
            </p>

            <Link
              href="/#hero"
              aria-label="Back to top"
              className="button-icon inline-flex h-10 w-10 items-center justify-center rounded-full"
            >
              <ArrowUp className="h-4 w-4" />
            </Link>

          </div>

        </div>

      </div>
    </footer>
  );
}
