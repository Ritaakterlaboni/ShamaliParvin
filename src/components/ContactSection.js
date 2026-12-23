"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send, Sparkles } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import ScrollReveal from "./ScrollReveal";

const INQUIRY_TYPES = [
  "AI-Powered SEO & Content",
  "Google Ads & Paid Social",
  "Shopify Store & CRO",
  "GA4 & Server-Side CAPI",
  "Full-Funnel Growth Retainer",
];

const BUDGET_RANGES = ["$1k – $3k", "$3k – $6k", "$6k – $12k", "$12k+"];

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    inquiryType: INQUIRY_TYPES[0],
    budget: BUDGET_RANGES[1],
    message: "",
  });
  const [status, setStatus] = useState({ state: "idle", message: "" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus({
        state: "error",
        message: "Please complete your name, email, and campaign brief.",
      });
      return;
    }

    setStatus({ state: "submitting", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          state: "error",
          message: data.error || "Unable to send your message right now.",
        });
        return;
      }

      setStatus({
        state: "success",
        message: data.message,
      });
      setFormState({
        name: "",
        email: "",
        inquiryType: INQUIRY_TYPES[0],
        budget: BUDGET_RANGES[1],
        message: "",
      });
    } catch {
      setStatus({
        state: "error",
        message: "Network error. Please try emailing directly.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[#E5DFD5] bg-[#F1ECE4]/55 py-20 dark:border-[#272A33] dark:bg-[#121419] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details */}
          <ScrollReveal className="lg:col-span-5">
            <p className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
              07 / Start a Growth Conversation
            </p>
            <h2 className="section-title section-title-manrope mt-3 text-3xl text-[#141413] dark:text-[#F4F1EA] sm:text-4xl lg:text-5xl">
              Let&apos;s scale your{" "}
              <span className="text-[#C85A32] dark:text-[#E87A54]">marketing</span>{" "}
              results together.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#5A5751] dark:text-[#A29E95]">
              Looking to grow organic search traffic, improve Google &amp; Meta ROAS, launch a high-converting Shopify store, or fix server-side conversion tracking? Share your goals below.
            </p>

            {/* Quick Copy Email Box */}
            <div className="mt-8 rounded-3xl border border-[#E5DFD5] bg-[#FAF8F5] p-6 dark:border-[#272A33] dark:bg-[#15171C]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]">
                <Mail className="h-3.5 w-3.5 text-[#C85A32] dark:text-[#E87A54]" />
                <span>Direct Email</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="text-base font-semibold text-[#141413] underline-offset-4 hover:underline dark:text-[#F4F1EA] sm:text-lg"
                >
                  {SITE_META.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="button-outline inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2D5A4C] dark:text-[#6EB89F]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {SITE_META.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] px-4 py-3 text-sm transition hover:border-[#C85A32] dark:border-[#272A33] dark:bg-[#15171C] dark:hover:border-[#E87A54]"
                >
                  <span className="font-semibold text-[#141413] dark:text-[#F4F1EA]">
                    {social.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#5A5751] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C85A32] dark:text-[#A29E95] dark:group-hover:text-[#E87A54]" />
                </a>
              ))}
            </div>
          </ScrollReveal>

          {/* Right Column: Interactive Form */}
          <ScrollReveal delay={100} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#E5DFD5] bg-white p-6 shadow-sm dark:border-[#272A33] dark:bg-[#15171C] sm:p-9"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Maya Rahman"
                    className="mt-2 w-full rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] px-4 py-3 text-sm text-[#141413] outline-none transition focus:border-[#C85A32] dark:border-[#272A33] dark:bg-[#0C0D10] dark:text-[#F4F1EA] dark:focus:border-[#E87A54]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="maya@brand.com"
                    className="mt-2 w-full rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] px-4 py-3 text-sm text-[#141413] outline-none transition focus:border-[#C85A32] dark:border-[#272A33] dark:bg-[#0C0D10] dark:text-[#F4F1EA] dark:focus:border-[#E87A54]"
                  />
                </div>
              </div>

              {/* Inquiry Type Pills */}
              <div className="mt-6">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]">
                  Service Focus
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((type) => {
                    const active = formState.inquiryType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setFormState({ ...formState, inquiryType: type })}
                        aria-pressed={active}
                        className="button-toggle rounded-full px-3.5 py-2 text-xs font-semibold"
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget Selector */}
              <div className="mt-6">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]">
                  Monthly Marketing / Project Budget
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {BUDGET_RANGES.map((range) => {
                    const active = formState.budget === range;
                    return (
                      <button
                        key={range}
                        type="button"
                        onClick={() => setFormState({ ...formState, budget: range })}
                        aria-pressed={active}
                        className="button-toggle rounded-xl py-2.5 text-xs font-semibold"
                      >
                        {range}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project Brief */}
              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]"
                >
                  Campaign Goals &amp; Website URL
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Share your store/website URL, current channels, and target growth goals..."
                  className="mt-2 w-full rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] px-4 py-3 text-sm text-[#141413] outline-none transition focus:border-[#C85A32] dark:border-[#272A33] dark:bg-[#0C0D10] dark:text-[#F4F1EA] dark:focus:border-[#E87A54]"
                />
              </div>

              {status.state === "error" && (
                <p
                  role="alert"
                  className="mt-4 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
                >
                  {status.message}
                </p>
              )}

              {status.state === "success" && (
                <div
                  role="status"
                  className="mt-4 flex items-start gap-3 rounded-2xl border border-[#2D5A4C]/30 bg-[#2D5A4C]/10 px-4 py-3.5 text-sm text-[#1D3F35] dark:border-[#6EB89F]/30 dark:bg-[#6EB89F]/10 dark:text-[#A7E2CD]"
                >
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
                  Typically replies within 24 hours.
                </p>
                <button
                  type="submit"
                  disabled={status.state === "submitting"}
                  className="button-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold"
                >
                  <span>{status.state === "submitting" ? "Sending..." : "Send Inquiry"}</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
