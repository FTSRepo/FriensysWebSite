"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect, useState } from "react";
import { AuroraButton } from "@/components/ui/AuroraButton";
import { sendContactEmail } from "@/lib/emailjs";
import { site } from "@/lib/site";
import { event } from "@/lib/analytics";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().optional(),
  schoolName: z.string().min(2, "Organisation name is required"),
  intent: z.enum(["consultation", "ai", "software", "workflow", "modernisation", "demo", "pricing", "support", "partnership", "other"]),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

/** Service-page slugs arrive as /contact?intent=<slug>; map them onto the form's options. */
const INTENT_FROM_URL: Record<string, FormData["intent"]> = {
  "agentic-ai": "ai",
  "ai-solutions": "ai",
  "custom-software": "software",
  "workflow-automation": "workflow",
  "modernisation-support": "modernisation",
  consulting: "consultation",
  "pricing-core": "pricing",
  "pricing-growth": "pricing",
  "pricing-custom-software": "pricing",
  "pricing-enterprise-solutions": "pricing",
  "pricing-workflow-automation": "pricing",
  "pricing-ai-integration": "pricing",
  messaging: "demo",
  "whatsapp-order-automation": "demo",
  "lending-crm-operations": "demo",
  "instagram-whatsapp-replies": "demo",
};

interface ContactFormProps {
  defaultIntent?: FormData["intent"];
}

export function ContactForm({ defaultIntent = "consultation" }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { intent: defaultIntent },
  });

  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("intent") ?? "";
    if (!raw) return;
    const mapped = INTENT_FROM_URL[raw] ?? schema.shape.intent.safeParse(raw).data;
    if (mapped) setValue("intent", mapped);
  }, [setValue]);

  async function onSubmit(data: FormData) {
    // Raw ?intent= value, kept for lead attribution (static export: read on the client).
    const source = new URLSearchParams(window.location.search).get("intent") ?? "";
    setStatus("sending");
    try {
      await sendContactEmail({
        from_name: data.name,
        from_email: data.email,
        phone: data.phone,
        school_name: data.schoolName,
        intent: data.intent,
        // legacy EmailJS template only renders location + message, so carry the new fields there too
        location: data.schoolName,
        message: `Enquiry: ${data.intent}${source ? ` (from: ${source})` : ""}
Organisation: ${data.schoolName}

${data.message}`,
      });
      event("generate_lead", { form: "contact", intent: data.intent, source: source || "direct" });
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[var(--radius-lg)] border border-accent-lime/20 bg-accent-lime/5 p-6 text-center">
        <p className="font-semibold text-accent-lime">Message sent!</p>
        <p className="mt-2 text-sm text-text-secondary">
          We&apos;ll get back to you within 24 hours on business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-1.5">
            Your name *
          </label>
          <input
            id="name"
            {...register("name")}
            className="w-full rounded-[var(--radius-md)] border border-border-strong bg-bg-overlay px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
            placeholder="Rakesh Kumar"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-danger" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-1.5">
            Work email *
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full rounded-[var(--radius-md)] border border-border-strong bg-bg-overlay px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
            placeholder="you@company.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-danger" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="school" className="block text-sm font-medium text-text-primary mb-1.5">
            Company / school name *
          </label>
          <input
            id="school"
            {...register("schoolName")}
            className="w-full rounded-[var(--radius-md)] border border-border-strong bg-bg-overlay px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
            placeholder="Your organisation"
          />
          {errors.schoolName && (
            <p className="mt-1 text-xs text-danger" role="alert">
              {errors.schoolName.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-text-primary mb-1.5">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            className="w-full rounded-[var(--radius-md)] border border-border-strong bg-bg-overlay px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none"
            placeholder="+91 96433 14016"
          />
        </div>
      </div>

      <div>
        <label htmlFor="intent" className="block text-sm font-medium text-text-primary mb-1.5">
          How can we help?
        </label>
        <select
          id="intent"
          {...register("intent")}
          className="w-full rounded-[var(--radius-md)] border border-border-strong bg-bg-overlay px-4 py-2.5 text-sm text-text-primary focus:border-accent-primary focus:outline-none"
        >
          <option value="consultation">Free consultation</option>
          <option value="software">Custom software / MVP</option>
          <option value="workflow">Workflow automation</option>
          <option value="ai">AI integration / AI agents</option>
          <option value="modernisation">Modernisation, support or dedicated team</option>
          <option value="demo">Book a product demo</option>
          <option value="pricing">Get a pricing quote</option>
          <option value="support">Technical support</option>
          <option value="partnership">Partnership enquiry</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-1.5">
          Message *
        </label>
        <textarea
          id="message"
          {...register("message")}
          rows={4}
          className="w-full rounded-[var(--radius-md)] border border-border-strong bg-bg-overlay px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-primary focus:outline-none resize-none"
          placeholder="Tell us what you want to build or improve — the problem, your timeline, and any systems involved."
        />
        {errors.message && (
          <p className="mt-1 text-xs text-danger" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p className="text-sm text-danger" role="alert">
          Failed to send. Email us directly at{" "}
          <a href={`mailto:${site.contact.email}`} className="underline">
            {site.contact.email}
          </a>
          .
        </p>
      )}

      <AuroraButton
        type="submit"
        disabled={status === "sending"}
        className="w-full justify-center"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </AuroraButton>
    </form>
  );
}
