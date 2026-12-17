import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center px-5 pt-24">
      <div className="max-w-lg text-center">
        <p className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
          404 / Page Not Found
        </p>
        <h1 className="section-title mt-4 text-5xl text-[#141413] dark:text-[#F4F1EA] sm:text-6xl">
          This page could not be found.
        </h1>
        <p className="mt-4 text-base text-[#5A5751] dark:text-[#A29E95]">
          The route you requested doesn&apos;t exist or may have moved to a new address.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C85A32] dark:bg-[#F4F1EA] dark:text-[#0C0D10]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
}
