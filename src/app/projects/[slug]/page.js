import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Layers, Mail } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
      images: [{ url: project.image, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((item) => item.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <article className="pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD5] bg-white/80 px-4 py-2 text-xs font-semibold text-[#141413] transition hover:border-[#C85A32] hover:text-[#C85A32] dark:border-[#272A33] dark:bg-[#15171C] dark:text-[#F4F1EA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#C85A32]/12 px-3 py-1 text-xs font-semibold text-[#C85A32] dark:bg-[#E87A54]/15 dark:text-[#E87A54]">
              {project.categoryLabel}
            </span>
            <span className="text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
              {project.client} · {project.year}
            </span>
          </div>

          <h1 className="section-title mt-4 text-4xl text-[#141413] dark:text-[#F4F1EA] sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#5A5751] dark:text-[#A29E95]">
            {project.summary}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#E5DFD5] py-5 dark:border-[#272A33] sm:grid-cols-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]">
                Engagement
              </p>
              <p className="mt-1 text-sm font-semibold text-[#141413] dark:text-[#F4F1EA]">
                {project.client}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]">
                Role
              </p>
              <p className="mt-1 text-sm font-semibold text-[#141413] dark:text-[#F4F1EA]">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]">
                Timeline
              </p>
              <p className="mt-1 text-sm font-semibold text-[#141413] dark:text-[#F4F1EA]">
                {project.timeline}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]">
                Year
              </p>
              <p className="mt-1 text-sm font-semibold text-[#141413] dark:text-[#F4F1EA]">
                {project.year}
              </p>
            </div>
          </div>
        </header>

        {/* Hero Showcase Image */}
        <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-3xl border border-[#E5DFD5] bg-[#F1ECE4] shadow-lg dark:border-[#272A33] dark:bg-[#15171C]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            unoptimized
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
            className="object-cover"
          />
        </div>

        {/* Highlights */}
        <section className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-3xl border border-[#E5DFD5] bg-white p-6 dark:border-[#272A33] dark:bg-[#15171C]"
            >
              <p className="section-title-manrope text-3xl font-semibold text-[#141413] dark:text-[#F4F1EA] sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#5A5751] dark:text-[#A29E95]">
                {metric.label}
              </p>
            </div>
          ))}
        </section>

        {/* Challenge & Strategy */}
        <section className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-[#E5DFD5] bg-[#FAF8F5] p-7 dark:border-[#272A33] dark:bg-[#15171C]">
            <h2 className="section-eyebrow text-[#C85A32] dark:text-[#E87A54]">
              01 / The Challenge
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#141413]/90 dark:text-[#F4F1EA]/90">
              {project.challenge}
            </p>
          </div>

          <div className="rounded-3xl border border-[#E5DFD5] bg-[#FAF8F5] p-7 dark:border-[#272A33] dark:bg-[#15171C]">
            <h2 className="section-eyebrow text-[#2D5A4C] dark:text-[#6EB89F]">
              02 / Strategy &amp; Implementation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#141413]/90 dark:text-[#F4F1EA]/90">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Platforms & Actions */}
        <section className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-[#E5DFD5] bg-white p-7 dark:border-[#272A33] dark:bg-[#15171C]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#5A5751] dark:text-[#A29E95]">
              Platforms &amp; Methods
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#F1ECE4] px-3.5 py-1.5 text-xs font-semibold text-[#141413] dark:bg-[#1E2128] dark:text-[#F4F1EA]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD5] px-5 py-2.5 text-sm font-semibold text-[#141413] transition hover:border-[#C85A32] dark:border-[#272A33] dark:text-[#F4F1EA]"
            >
              <Layers className="h-4 w-4" />
              <span>Explore Services</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b24d28] dark:bg-[#E87A54] dark:text-[#0C0D10]"
            >
              <Mail className="h-4 w-4" />
              <span>Discuss a Campaign</span>
            </Link>
          </div>
        </section>

        {/* Next Project Navigation */}
        <div className="mt-14 border-t border-[#E5DFD5] pt-10 dark:border-[#272A33]">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between rounded-3xl border border-[#E5DFD5] bg-[#F1ECE4]/60 p-7 transition hover:border-[#C85A32] dark:border-[#272A33] dark:bg-[#15171C]"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5A5751] dark:text-[#A29E95]">
                Next Case Study
              </p>
              <p className="mt-1 section-title-manrope text-2xl font-semibold text-[#141413] transition group-hover:text-[#C85A32] dark:text-[#F4F1EA] dark:group-hover:text-[#E87A54] sm:text-3xl">
                {nextProject.title}
              </p>
            </div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#141413] text-[#FAF8F5] transition group-hover:translate-x-1 group-hover:bg-[#C85A32] dark:bg-[#F4F1EA] dark:text-[#0C0D10]">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
}
