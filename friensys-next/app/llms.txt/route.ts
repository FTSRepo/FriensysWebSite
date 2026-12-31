import { getProducts, getSolutions } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const products = getProducts();
  const solutions = getSolutions();

  const body = `# Friensys

> Cloud-based school management ERP for Indian schools. Modules for fees, attendance, academics, timetable, library, and parent communication. DPDPA-aligned. Friensys also builds CRM, AI and workflow applications for other businesses.

## Company

- Founded: 2017
- HQ: Greater Noida, Uttar Pradesh, India
- Customers: schools across India
- Tech: Cloud-hosted, mobile-first, accessible on any device

## Products

${products.map((p) => `- [${p.name}](https://friensys.com/products/${p.slug}): ${p.tagline}`).join("\n")}

## CRM, AI and Workflow Applications

Friensys applications for businesses outside education.

${solutions.map((s) => `- [${s.name}](https://friensys.com/solutions/${s.slug}): ${s.summary} Status: ${s.status.label}.`).join("\n")}

## Key Pages

- [Home](https://friensys.com/)
- [School ERP](https://friensys.com/school-erp)
- [CRM, AI and Workflow Solutions](https://friensys.com/solutions)
- [Pricing](https://friensys.com/pricing)
- [About](https://friensys.com/about)
- [Contact](https://friensys.com/contact)
- [Security](https://friensys.com/security)
- [Blog](https://friensys.com/blog)
- [Full content index](https://friensys.com/api/llms-full)

## Contact

- Email: info@friensys.com
- Demo: https://friensys.com/contact?intent=demo
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
