import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getServices, getService } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { DetailPage } from "@/components/sections/detail/DetailPage";
import { AgenticShowcase } from "@/components/sections/home/AgenticShowcase";
import { SolutionsTeaser } from "@/components/sections/home/SolutionsTeaser";
import { Leadership } from "@/components/sections/home/Leadership";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildServiceSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.seoTitle ?? service.name,
    description: service.seoDescription ?? service.short,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd
        data={buildServiceSchema({
          name: service.h1 ?? service.name,
          description: service.seoDescription ?? service.short,
          url: `/services/${slug}`,
        })}
      />
      <DetailPage
        page={service}
        section={{ label: "Services", href: "/services" }}
        extra={
          service.slug === "agentic-ai" ? (
            <AgenticShowcase showLink={false} />
          ) : service.slug === "workflow-automation" ? (
            <SolutionsTeaser />
          ) : undefined
        }
        experts={<Leadership title="Who leads this work" />}
      />
    </>
  );
}
