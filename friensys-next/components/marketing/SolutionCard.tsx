import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { DynIcon } from "@/components/ui/DynIcon";
import type { Solution } from "@/lib/content";

export function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-border-subtle bg-bg-elevated p-6 transition-colors hover:border-border-strong"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-bg-overlay text-accent-primary">
          <DynIcon name={solution.icon} className="h-6 w-6" />
        </div>
        <Badge variant="roadmap">{solution.status.label}</Badge>
      </div>
      <p className="mb-1 text-xs text-text-secondary">{solution.sector}</p>
      <h3 className="mb-2 text-lg font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
        {solution.name}
      </h3>
      <p className="mb-6 text-sm leading-relaxed text-text-secondary">{solution.summary}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        {solution.areas.map((area) => (
          <Badge key={area}>{area}</Badge>
        ))}
      </div>
    </Link>
  );
}
