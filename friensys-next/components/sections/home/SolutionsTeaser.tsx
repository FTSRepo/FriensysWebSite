import { SolutionCard } from "@/components/marketing/SolutionCard";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSolutions } from "@/lib/content";

export function SolutionsTeaser() {
  return (
    <section className="border-y border-border-subtle bg-bg-elevated py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="New from Friensys: CRM, AI and workflow applications"
          subtitle="Built for distributors, lenders and brands, and preparing for launch."
          align="left"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {getSolutions().map((s) => (
            <SolutionCard key={s.slug} solution={s} />
          ))}
        </div>
        <div className="mt-10">
          <AuroraButton href="/solutions" variant="outline">
            Explore the applications
          </AuroraButton>
        </div>
      </div>
    </section>
  );
}
