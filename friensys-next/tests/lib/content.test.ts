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

import {
  getServices,
  getService,
  getIndustries,
  getIndustry,
  getTeam,
  getEngagements,
} from "@/lib/content";
import { readFileSync } from "node:fs";

describe("repositioning content", () => {
  it("has the six service lines, core offers first", () => {
    expect(getServices().map((s) => s.slug)).toEqual([
      "custom-software",
      "workflow-automation",
      "ai-solutions",
      "agentic-ai",
      "modernisation-support",
      "consulting",
    ]);
  });

  it("has the four industries", () => {
    expect(getIndustries().map((i) => i.slug)).toEqual([
      "education",
      "retail",
      "healthcare",
      "finance-logistics-manufacturing",
    ]);
  });

  it("finds service and industry by slug, undefined otherwise", () => {
    expect(getService("consulting")?.name).toBeTruthy();
    expect(getIndustry("education")?.name).toBeTruthy();
    expect(getService("__no__")).toBeUndefined();
    expect(getIndustry("__no__")).toBeUndefined();
  });

  it("every relatedProducts slug resolves to a real product", () => {
    for (const page of [...getServices(), ...getIndustries()]) {
      for (const slug of page.relatedProducts) {
        expect(getProduct(slug), `${page.slug} -> ${slug}`).toBeDefined();
      }
    }
  });

  it("detail pages carry the fields the template renders", () => {
    for (const page of [...getServices(), ...getIndustries()]) {
      expect(page.problems.length).toBeGreaterThanOrEqual(3);
      expect(page.deliverables.length).toBeGreaterThanOrEqual(3);
      expect(page.faqs.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("has a founder and engagement models", () => {
    expect(getTeam().length).toBeGreaterThanOrEqual(1);
    expect(getEngagements().map((e) => e.name)).toContain("AI Opportunity Audit");
  });

  it("retired products stay removed", () => {
    expect(getProduct("odsas")).toBeUndefined();
    expect(getProduct("marketplace")).toBeUndefined();
  });

  it("never claims 500+ schools in content", () => {
    for (const f of ["stats", "products", "faqs", "case-studies"]) {
      expect(readFileSync(`content/${f}.json`, "utf8")).not.toContain("500+");
    }
  });
});

import { getFeaturedCases, getFeaturedCase } from "@/lib/content";

describe("featured case studies", () => {
  it("has the three agreed case studies", () => {
    expect(getFeaturedCases().map((c) => c.slug)).toEqual([
      "unique-educational-institute",
      "vk-enterprises-loyalty",
      "friensys-school-erp",
    ]);
  });

  it("filters by industry and links only to real products and industries", () => {
    expect(getFeaturedCases("retail").map((c) => c.slug)).toEqual(["vk-enterprises-loyalty"]);
    const industrySlugs = getIndustries().map((i) => i.slug);
    for (const c of getFeaturedCases()) {
      for (const p of c.products) expect(getProduct(p), `${c.slug} -> ${p}`).toBeDefined();
      for (const i of c.industries) expect(industrySlugs).toContain(i);
    }
    expect(getFeaturedCase("__no__")).toBeUndefined();
  });

  it("lists both co-founders", () => {
    expect(getTeam().map((m) => m.name)).toEqual(["Vikram Kumar", "Nidhi Priya"]);
  });
});

import { getSolutions, getSolution, getSolutionPillars, getBuildStories } from "@/lib/content";

describe("new applications", () => {
  it("has unique slugs that resolve", () => {
    const slugs = getSolutions().map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(getSolution(slug)?.slug).toBe(slug);
    expect(getSolution("__no__")).toBeUndefined();
  });

  it("lists capabilities for exactly the areas each application claims", () => {
    for (const s of getSolutions()) {
      expect(s.capabilities.map((c) => c.area)).toEqual(s.areas);
      expect(s.status.detail).toBeTruthy();
    }
  });

  it("shows a launch status for every build story", () => {
    for (const c of getBuildStories()) {
      expect(getSolution(c.slug)?.status.label, c.slug).toBeTruthy();
      expect(c.stats).toBeUndefined();
    }
  });

  it("backs every pillar with at least one application", () => {
    for (const p of getSolutionPillars()) {
      expect(getSolutions().some((s) => s.areas.includes(p.area))).toBe(true);
    }
  });
});
