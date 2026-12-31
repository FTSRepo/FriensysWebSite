import productsJson from "@/content/products.json";
import schoolsJson from "@/content/schools.json";
import testimonialsJson from "@/content/testimonials.json";
import statsJson from "@/content/stats.json";
import aiFeaturesJson from "@/content/ai-features.json";
import modulesJson from "@/content/modules.json";
import caseStudiesJson from "@/content/case-studies.json";
import navJson from "@/content/nav.json";
import faqsJson from "@/content/faqs.json";
import servicesJson from "@/content/services.json";
import industriesJson from "@/content/industries.json";
import teamJson from "@/content/team.json";
import engagementsJson from "@/content/engagements.json";
import solutionsJson from "@/content/solutions.json";
import servicePricingJson from "@/content/service-pricing.json";
import { z } from "zod";

const productSchema = z.object({
  slug: z.string(),
  name: z.string(),
  tagline: z.string(),
  summary: z.string(),
  /** <title> text before " | Friensys"; falls back to name. */
  seoTitle: z.string().optional(),
  /** Meta description (aim 140-155 chars); falls back to summary. */
  seoDescription: z.string().optional(),
  hero: z.string(),
  icon: z.string(),
  /** Shows a "New" badge on the product card. */
  isNew: z.boolean().optional(),
  features: z.array(z.string()),
  primaryCta: z.object({ label: z.string(), href: z.string() }),
});

const schoolSchema = z.object({
  name: z.string(),
  city: z.string(),
  board: z.string(),
  logo: z.string(),
});

const testimonialSchema = z.object({
  quote: z.string(),
  author: z.string(),
  city: z.string(),
  schoolLogo: z.string(),
  rating: z.number().min(1).max(5),
});

const statSchema = z.object({
  value: z.number(),
  label: z.string(),
  format: z.enum(["plus", "exact", "percent"]),
});

const aiFeatureSchema = z.object({
  title: z.string(),
  summary: z.string(),
  quarter: z.string(),
  icon: z.string(),
});

const moduleGroupSchema = z.object({
  name: z.string(),
  modules: z.array(z.string()),
});

const caseStudySchema = z.object({
  slug: z.string(),
  school: z.string(),
  city: z.string(),
  title: z.string(),
  summary: z.string(),
  stats: z.array(z.object({ label: z.string(), value: z.string() })),
  logo: z.string(),
});

const faqSchema = z.object({ q: z.string(), a: z.string() });

const featuredCaseSchema = z.object({
  slug: z.string(),
  client: z.string(),
  industry: z.string(),
  industries: z.array(z.string()),
  location: z.string(),
  logo: z.string(),
  title: z.string(),
  summary: z.string(),
  /** Meta description (aim 140-155 chars); falls back to summary. */
  seoDescription: z.string().optional(),
  services: z.array(z.string()),
  products: z.array(z.string()),
  challenge: z.array(z.string()),
  solution: z.array(z.string()),
  outcomes: z.array(z.string()),
  stats: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  quote: z.string().optional(),
  quoteBy: z.string().optional(),
});

const detailPageSchema = z.object({
  slug: z.string(),
  name: z.string(),
  /** <title> text before " | Friensys"; falls back to name. */
  seoTitle: z.string().optional(),
  /** Keyword-led H1; hero.title then shows as the sub-heading. */
  h1: z.string().optional(),
  short: z.string(),
  /** Meta description (aim 140-155 chars); falls back to short. */
  seoDescription: z.string().optional(),
  icon: z.string(),
  proof: z.string().optional(),
  hero: z.object({ title: z.string(), promise: z.string() }),
  problems: z.array(z.string()),
  deliverables: z.array(z.object({ title: z.string(), body: z.string() })),
  useCases: z.array(z.object({ title: z.string(), body: z.string() })).optional(),
  tech: z.array(z.string()),
  relatedProducts: z.array(z.string()),
  faqs: z.array(faqSchema),
});

const teamMemberSchema = z.object({
  name: z.string(),
  role: z.string(),
  years: z.string().optional(),
  bio: z.string(),
  skills: z.array(z.string()),
  photo: z.string().optional(),
  linkedin: z.string().optional(),
});

const engagementSchema = z.object({
  name: z.string(),
  buyer: z.string(),
  deliverable: z.string(),
  icon: z.string(),
});

const solutionAreaSchema = z.enum(["CRM", "AI", "Workflow"]);
const titledTextSchema = z.object({ title: z.string(), body: z.string() });

const pillarSchema = titledTextSchema.extend({
  area: solutionAreaSchema,
  icon: z.string(),
  points: z.array(z.string()),
});

/** Applications that are built but not yet live with customers; live ones belong in products.json. */
const solutionSchema = z.object({
  slug: z.string(),
  name: z.string(),
  tagline: z.string(),
  summary: z.string(),
  sector: z.string(),
  icon: z.string(),
  areas: z.array(solutionAreaSchema),
  status: z.object({ label: z.string(), detail: z.string() }),
  problem: z.string(),
  steps: z.array(titledTextSchema),
  capabilities: z.array(z.object({ area: solutionAreaSchema, points: z.array(z.string()) })),
  safeguards: z.array(titledTextSchema),
  stack: z.array(z.string()),
  faqs: z.array(faqSchema),
});

const products = z.object({ products: z.array(productSchema) }).parse(productsJson).products;
const schools = z.object({ schools: z.array(schoolSchema) }).parse(schoolsJson).schools;
const testimonials = z
  .object({ testimonials: z.array(testimonialSchema) })
  .parse(testimonialsJson).testimonials;
const stats = z.record(z.string(), statSchema).parse(statsJson);
const aiFeatures = z
  .object({
    live: z.array(aiFeatureSchema),
    roadmap: z.array(aiFeatureSchema),
    manifesto: z.object({ headline: z.string(), body: z.string() }),
  })
  .parse(aiFeaturesJson);
const modules = z.object({ groups: z.array(moduleGroupSchema) }).parse(modulesJson).groups;
const caseStudyData = z
  .object({ studies: z.array(caseStudySchema), featured: z.array(featuredCaseSchema), builds: z.array(featuredCaseSchema) })
  .parse(caseStudiesJson);
const caseStudies = caseStudyData.studies;
const featuredCases = caseStudyData.featured;
/** Our own applications before launch; each slug matches a solution, which holds its status. */
const buildStories = caseStudyData.builds;
const faqs = z.record(z.string(), z.array(faqSchema)).parse(faqsJson);
const services = z.object({ services: z.array(detailPageSchema) }).parse(servicesJson).services;
const industries = z
  .object({ industries: z.array(detailPageSchema) })
  .parse(industriesJson).industries;
const team = z.object({ team: z.array(teamMemberSchema) }).parse(teamJson).team;
const engagements = z
  .object({ engagements: z.array(engagementSchema) })
  .parse(engagementsJson).engagements;

const servicePricing = z
  .object({
    services: z.array(
      z.object({
        slug: z.string(),
        name: z.string(),
        icon: z.string(),
        summary: z.string(),
        /** Optional amount, e.g. "₹2,00,000"; the page shows "From …" when set. */
        startingPrice: z.string().optional(),
        model: z.string(),
        startWith: z.string(),
        drivers: z.array(z.string()),
        href: z.string(),
      })
    ),
  })
  .parse(servicePricingJson).services;

export function getServicePricing() {
  return servicePricing;
}

const solutionsContent = z
  .object({ pillars: z.array(pillarSchema), solutions: z.array(solutionSchema) })
  .parse(solutionsJson);

export function getSolutions() {
  return solutionsContent.solutions;
}
export function getSolution(slug: string) {
  return solutionsContent.solutions.find((s) => s.slug === slug);
}
export function getSolutionPillars() {
  return solutionsContent.pillars;
}
export type Solution = (typeof solutionsContent.solutions)[number];

export function getProducts() {
  return products;
}
export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
export function getSchools() {
  return schools;
}
export function getTestimonials() {
  return testimonials;
}
export function getStats() {
  return stats;
}
export function getAiFeatures() {
  return aiFeatures;
}
export function getModules() {
  return modules;
}
export function getCaseStudies() {
  return caseStudies;
}
export function getCaseStudy(slug: string) {
  return caseStudies.find((s) => s.slug === slug);
}
export function getNav() {
  return navJson as typeof navJson;
}
export function getFaqs(key: string) {
  return faqs[key] ?? [];
}

export function getServices() {
  return services;
}
export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
export function getIndustries() {
  return industries;
}
export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
export function getTeam() {
  return team;
}
export function getEngagements() {
  return engagements;
}

export function getFeaturedCases(industry?: string) {
  return industry ? featuredCases.filter((c) => c.industries.includes(industry)) : featuredCases;
}
export function getFeaturedCase(slug: string) {
  return featuredCases.find((c) => c.slug === slug);
}
export function getBuildStories() {
  return buildStories;
}

export type FeaturedCase = (typeof featuredCases)[number];
export type DetailPage = (typeof services)[number];
export type TeamMember = (typeof team)[number];
export type Product = (typeof products)[number];
export type School = (typeof schools)[number];
export type Testimonial = (typeof testimonials)[number];
export type CaseStudy = (typeof caseStudies)[number];
