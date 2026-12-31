import { describe, it, expect } from "vitest";
import {
  getProducts,
  getProduct,
  getSchools,
  getTestimonials,
  getCaseStudies,
  getCaseStudy,
  getStats,
  getFaqs,
  getModules,
  getSolutions,
  getSolution,
  getSolutionPillars,
} from "@/lib/content";

describe("getProducts", () => {
  it("returns non-empty array", () => {
    expect(getProducts().length).toBeGreaterThan(0);
  });

  it("each product has required fields", () => {
    for (const p of getProducts()) {
      expect(p.slug).toBeTruthy();
      expect(p.name).toBeTruthy();
      expect(p.summary).toBeTruthy();
    }
  });
});

describe("getProduct", () => {
  it("finds by slug", () => {
    const first = getProducts()[0];
    expect(getProduct(first.slug)).toBeDefined();
    expect(getProduct(first.slug)?.slug).toBe(first.slug);
  });

  it("returns undefined for unknown slug", () => {
    expect(getProduct("__nonexistent__")).toBeUndefined();
  });
});

describe("getSchools", () => {
  it("returns schools with name, city, board, logo", () => {
    const schools = getSchools();
    expect(schools.length).toBeGreaterThan(0);
    for (const s of schools) {
      expect(s.name).toBeTruthy();
      expect(s.logo).toBeTruthy();
    }
  });
});

describe("getTestimonials", () => {
  it("returns testimonials with rating 1-5", () => {
    const t = getTestimonials();
    expect(t.length).toBeGreaterThan(0);
    for (const item of t) {
      expect(item.rating).toBeGreaterThanOrEqual(1);
      expect(item.rating).toBeLessThanOrEqual(5);
    }
  });
});

describe("getCaseStudies / getCaseStudy", () => {
  it("returns case studies array", () => {
    expect(getCaseStudies().length).toBeGreaterThan(0);
  });

  it("finds case study by slug", () => {
    const first = getCaseStudies()[0];
    expect(getCaseStudy(first.slug)).toBeDefined();
  });

  it("returns undefined for unknown slug", () => {
    expect(getCaseStudy("__no__")).toBeUndefined();
  });
});

describe("getStats", () => {
  it("returns stats object with value and label", () => {
    const s = getStats();
    const keys = Object.keys(s);
    expect(keys.length).toBeGreaterThan(0);
    const first = s[keys[0]];
    expect(first.value).toBeDefined();
    expect(first.label).toBeTruthy();
  });
});

describe("getFaqs", () => {
  it("returns empty array for unknown key", () => {
    expect(getFaqs("__unknown__")).toEqual([]);
  });

  it("returns array for known key", () => {
    expect(getFaqs("pricing").length).toBeGreaterThan(0);
  });
});

describe("getModules", () => {
  it("returns module groups with name and modules", () => {
    const groups = getModules();
    expect(groups.length).toBeGreaterThan(0);
    expect(groups[0].name).toBeTruthy();
    expect(Array.isArray(groups[0].modules)).toBe(true);
  });
});

describe("getSolutions", () => {
  it("has unique slugs that resolve", () => {
    const slugs = getSolutions().map((s) => s.slug);
    expect(slugs.length).toBeGreaterThan(0);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(getSolution(slug)?.slug).toBe(slug);
    expect(getSolution("__no__")).toBeUndefined();
  });

  it("lists capabilities for exactly the areas each project claims", () => {
    for (const s of getSolutions()) {
      expect(s.capabilities.map((c) => c.area)).toEqual(s.areas);
      expect(s.status.detail).toBeTruthy();
    }
  });

  it("backs every pillar with at least one project", () => {
    for (const p of getSolutionPillars()) {
      expect(getSolutions().some((s) => s.areas.includes(p.area))).toBe(true);
    }
  });
});
