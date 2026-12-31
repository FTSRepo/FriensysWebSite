"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { getNav } from "@/lib/content";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { MegaMenu } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = getNav();
  const navRef = useRef<HTMLElement>(null);
  const hovered = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  function show(label: string) {
    clearTimeout(timer.current);
    // With a panel already open, wait before switching so a diagonal move to it isn't cut off.
    if (openMenu) timer.current = setTimeout(() => setOpenMenu(label), 150);
    else setOpenMenu(label);
  }

  function hideSoon() {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpenMenu(null), 300);
  }

  function close() {
    clearTimeout(timer.current);
    setOpenMenu(null);
  }

  useEffect(() => {
    if (!openMenu) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    function onPointerDown(e: PointerEvent) {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [openMenu]);

  return (
    <header className="sticky top-0 z-50 w-full bg-bg-base/90 backdrop-blur-md border-b border-border-subtle">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 xl:gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <Image
              src="/brand/friensys-mark.svg"
              alt="Friensys"
              width={28}
              height={28}
              style={{ width: 28, height: 28 }}
              priority
            />
            <span className="text-lg font-bold text-text-primary tracking-tight">
              friensys
            </span>
          </Link>

          {/* Desktop nav */}
          <nav ref={navRef} className="hidden lg:flex items-center gap-0.5 flex-1">
            {nav.header.map((item) =>
              "items" in item ? (
                <div
                  key={item.label}
                  className="relative"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    hovered.current = true;
                    show(item.label);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== "mouse") return;
                    hovered.current = false;
                    hideSoon();
                  }}
                >
                  <button
                    type="button"
                    aria-expanded={openMenu === item.label}
                    aria-haspopup="true"
                    onClick={() => {
                      clearTimeout(timer.current);
                      // Hovering already opened it, so a mouse click must not close it again.
                      const keepOpen = hovered.current || openMenu !== item.label;
                      setOpenMenu(keepOpen ? item.label : null);
                    }}
                    className={cn(
                      "flex items-center gap-1 px-2 xl:px-3 py-2 text-sm font-medium rounded-md transition-colors",
                      openMenu === item.label
                        ? "text-text-primary"
                        : "text-text-secondary hover:text-text-primary"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 opacity-60 transition-transform duration-150",
                        openMenu === item.label && "rotate-180"
                      )}
                    />
                  </button>
                  {openMenu === item.label && (
                    <MegaMenu
                      items={item.items ?? []}
                      onClose={close}
                    />
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={(item as { href: string }).href}
                  className="px-2 xl:px-3 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors rounded-md"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <AuroraButton href="/contact?intent=consultation" size="sm" className="hidden lg:inline-flex">
              Book a free consultation
            </AuroraButton>
            <button
              className="lg:hidden p-2 text-text-secondary hover:text-text-primary"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        nav={nav}
      />
    </header>
  );
}
