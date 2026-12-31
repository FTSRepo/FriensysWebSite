import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { getProducts, getSchools, getTestimonials, getCaseStudies } from "@/lib/content";

describe("content images", () => {
  const images = [
    ...getProducts().flatMap((p) => p.hero ?? []),
    ...getSchools().map((s) => s.logo),
    ...getTestimonials().map((t) => t.schoolLogo),
    ...getCaseStudies().map((c) => c.logo),
  ];
  it.each([...new Set(images)])("%s exists in public/", (src) => {
    expect(existsSync(`public${src}`)).toBe(true);
  });
});
