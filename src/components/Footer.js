import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5DFD5] bg-[#FAF8F5] py-12 dark:border-[#272A33] dark:bg-[#0C0D10]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3.5">
          <Link href="/#hero" aria-label="Back to Home" className="group">
            <BrandLogo size={40} />
          </Link>
          <div>
            <p className="section-title-manrope text-xl font-semibold text-[#141413] dark:text-[#F4F1EA]">
              {SITE_META.name}
            </p>
            <p className="mt-0.5 text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
              © {year} {SITE_META.name} · {SITE_META.role}.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/#about"
            className="text-xs font-semibold text-[#5A5751] transition hover:text-[#C85A32] dark:text-[#A29E95] dark:hover:text-[#E87A54]"
          >
            About
          </Link>
          <Link
            href="/#services"
            className="text-xs font-semibold text-[#5A5751] transition hover:text-[#C85A32] dark:text-[#A29E95] dark:hover:text-[#E87A54]"
          >
            Services
          </Link>
          <Link
            href="/#portfolio"
            className="text-xs font-semibold text-[#5A5751] transition hover:text-[#C85A32] dark:text-[#A29E95] dark:hover:text-[#E87A54]"
          >
            Portfolio
          </Link>
          <Link
            href="/#awards"
            className="text-xs font-semibold text-[#5A5751] transition hover:text-[#C85A32] dark:text-[#A29E95] dark:hover:text-[#E87A54]"
          >
            Awards
          </Link>
          {SITE_META.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-[#5A5751] transition hover:text-[#C85A32] dark:text-[#A29E95] dark:hover:text-[#E87A54]"
            >
              {social.label}
            </a>
          ))}

          <Link
            href="/#hero"
            aria-label="Back to top"
            className="button-icon inline-flex h-10 w-10 items-center justify-center rounded-full"
          >
            <ArrowUp className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
