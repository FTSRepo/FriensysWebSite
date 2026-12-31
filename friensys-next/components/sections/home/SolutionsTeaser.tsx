import { SolutionCard } from "@/components/marketing/SolutionCard";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSolutions } from "@/lib/content";

export function SolutionsTeaser() {
  return (
    <section className="bg-bg-elevated py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Beyond schools"
          title="Friensys applications for other businesses"
          subtitle="CRM, AI and workflow software for distributors, lenders and brands, from the team behind Friensys School ERP."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 [&>a]:bg-bg-base">
          {getSolutions().map((s) => (
            <SolutionCard key={s.slug} solution={s} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <AuroraButton href="/solutions" variant="outline">
            Explore the applications
          </AuroraButton>
        </div>
      </div>
    </section>
  );
}
