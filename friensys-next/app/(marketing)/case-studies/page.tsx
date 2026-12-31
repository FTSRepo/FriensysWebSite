import Image from "next/image";
import { getSchools, getCaseStudies, getFeaturedCases, getBuildStories } from "@/lib/content";
import { FeaturedCaseCard } from "@/components/marketing/FeaturedCaseCard";
import { buildMetadata } from "@/lib/seo";
import { CTASection } from "@/components/sections/shared/CTASection";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildOrganizationSchema } from "@/lib/schema";

export const metadata = buildMetadata({
  title: "Case Studies & Clients",
  description:
    "Friensys case studies in custom software, workflow automation and AI for education, retail, distribution and lending: the problem, the solution and the outcome.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const schools = getSchools();
  const caseStudies = getCaseStudies();
  const featured = getFeaturedCases();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Case studies", url: "/case-studies" },
        ])}
      />
      <JsonLd data={buildOrganizationSchema()} />

      <section className="py-20 md:py-28 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent-primary">
            Case studies
          </p>
          <h1 className="mb-4 text-4xl font-bold text-text-primary md:text-5xl">
            Work that runs in production
          </h1>
          <p className="text-lg text-text-secondary">
            100+ institutions run Friensys software every day — from 200-student schools to
            3,000-student campuses — alongside the retail and manufacturing businesses on our other platforms.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {featured.map((s) => (
            <FeaturedCaseCard key={s.slug} study={s} />
          ))}
        </div>
      </section>

      <section className="border-t border-border-subtle py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <h2 className="mb-4 text-3xl font-bold text-text-primary">How we built it</h2>
            <p className="text-text-secondary">
              Workflow and AI projects from our own team that are preparing for launch: the problem,
              the decisions we made and where each one stands today.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {getBuildStories().map((s) => (
              <FeaturedCaseCard key={s.slug} study={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg-elevated py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-6 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 items-center justify-items-center">
            {schools.map((school) => (
              <div
                key={school.logo}
                className="flex h-16 w-full items-center justify-center rounded-[var(--radius-md)] border border-border-subtle bg-bg-overlay p-3 transition-colors hover:border-border-strong"
                title={school.name}
              >
                <Image
                  src={school.logo}
                  alt={school.name}
                  width={80}
                  height={32}
                  style={{ width: "auto", height: "auto" }}
                  className="max-h-8 max-w-full object-contain opacity-70 transition-opacity hover:opacity-100"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {caseStudies.length > 0 && (
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-center text-3xl font-bold text-text-primary">
              More results from schools on Friensys
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((cs) => (
                <article
                  key={cs.slug}
                  className="rounded-[var(--radius-lg)] border border-border-subtle bg-bg-elevated p-8"
                >
                  <div className="mb-6">
                    <p className="font-semibold text-text-primary">{cs.school}</p>
                    <p className="text-xs text-text-muted">{cs.city}</p>
                  </div>

                  <h3 className="mb-4 text-sm font-medium text-text-primary leading-snug">
                    {cs.title}
                  </h3>

                  <p className="mb-6 text-sm leading-relaxed text-text-secondary">
                    {cs.summary}
                  </p>

                  <dl className="grid grid-cols-3 gap-4 border-t border-border-subtle pt-6">
                    {cs.stats.map(({ label, value }) => (
                      <div key={label}>
                        <dt className="text-xs text-text-muted">{label}</dt>
                        <dd className="mt-1 text-xl font-bold text-accent-primary">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        title="Want results like these?"
        subtitle="Tell us the problem. We'll tell you honestly whether software or AI can move the number."
      />
    </>
  );
}
