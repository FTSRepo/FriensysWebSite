import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { getNav } from "@/lib/content";
import { Badge } from "@/components/ui/Badge";

const linkClass = "text-text-secondary hover:text-text-primary transition-colors";
const contactClass = `inline-flex items-center gap-2.5 ${linkClass}`;
const iconClass = "size-4 shrink-0 text-text-muted";

export function SiteFooter() {
  // Legal links sit in the bottom bar; every other section is a column.
  const { Legal: legal = [], ...sections } = getNav().footer;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-elevated">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-[17rem_1fr] lg:gap-16 xl:gap-24">
          {/* Brand and contact */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/brand/friensys-mark.svg"
                alt=""
                width={28}
                height={28}
                style={{ width: 28, height: 28 }}
              />
              <span className="text-lg font-bold text-text-primary tracking-tight">friensys</span>
            </Link>
            <p className="mt-4 text-sm text-text-secondary leading-relaxed">
              Custom software, workflow automation and AI integrations, plus our
              own products used by 100+ institutions. Building in Greater Noida
              since 2017.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a href={`mailto:${site.contact.email}`} className={contactClass}>
                  <Mail aria-hidden className={iconClass} />
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className={contactClass}>
                  <Phone aria-hidden className={iconClass} />
                  {site.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-text-secondary">
                <MapPin aria-hidden className={`mt-0.5 ${iconClass}`} />
                <span>
                  {site.address.locality},<br />
                  {site.address.region} {site.address.postal}
                </span>
              </li>
              {site.social.linkedin && (
                <li>
                  <a
                    href={site.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={contactClass}
                  >
                    <ArrowUpRight aria-hidden className={iconClass} />
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Link columns: sized to their content on desktop so labels stay on one line */}
          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[repeat(4,auto)] md:justify-between"
          >
            {Object.entries(sections).map(([section, items]) => (
              <div key={section}>
                <h3 className="mb-4 text-sm font-semibold text-text-primary">{section}</h3>
                <ul className="space-y-3 text-sm">
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-5 border-t border-border-subtle pt-8 text-xs text-text-muted">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              <Badge variant="dpdpa">DPDPA aligned</Badge>
              <Badge variant="aws">AWS Mumbai</Badge>
            </div>
          </div>
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
