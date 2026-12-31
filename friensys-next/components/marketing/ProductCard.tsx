import Link from "next/link";
import { DynIcon } from "@/components/ui/DynIcon";
import { Badge } from "@/components/ui/Badge";
import type { Product } from "@/lib/content";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block rounded-[var(--radius-lg)] border border-border-subtle bg-bg-elevated p-6 transition-colors hover:border-border-strong"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-bg-overlay text-accent-primary">
          <DynIcon name={product.icon} className="h-6 w-6" />
        </div>
        {product.isNew && <Badge variant="new">New</Badge>}
      </div>
      <h3 className="mb-1 font-semibold text-text-primary transition-colors group-hover:text-accent-primary">
        {product.name}
      </h3>
      <p className="text-sm leading-relaxed text-text-secondary">{product.tagline}</p>
      <ul className="mt-4 space-y-1">
        {product.features.slice(0, 3).map((f) => (
          <li key={f} className="flex items-center gap-2 text-xs text-text-muted">
            <span className="h-1 w-1 shrink-0 rounded-full bg-accent-primary" />
            {f}
          </li>
        ))}
      </ul>
    </Link>
  );
}
