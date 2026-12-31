import Image from "next/image";
import { getSchools } from "@/lib/content";

export function TrustStrip() {
  const schools = getSchools();

  return (
    <section className="border-y border-border-subtle bg-bg-elevated py-14">
      <p className="mb-8 px-4 text-center text-sm font-semibold uppercase tracking-widest text-text-secondary">
        100+ institutions run Friensys software
      </p>
      {/* The list is repeated once so the loop has no visible seam. */}
      <div className="marquee">
        <div className="marquee-track">
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className="flex shrink-0">
              {schools.map((school) => (
                <li
                  key={school.logo}
                  title={school.name}
                  className="mr-5 flex h-32 w-44 shrink-0 items-center justify-center rounded-[var(--radius-lg)] border border-border-subtle bg-white p-4 shadow-sm"
                >
                  <Image
                    src={school.logo}
                    alt={copy ? "" : school.name}
                    width={144}
                    height={96}
                    className="h-24 w-36 object-contain"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
