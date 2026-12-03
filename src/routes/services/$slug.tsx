import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { clinicConfig } from "@/config";
import { getService, services } from "@/data/site";
import {
  CallButton,
  PageHero,
  Section,
  ServiceImage,
  WhatsAppButton,
} from "@/components/site/ui";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (!getService(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => {
    const s = loaderData ? getService(loaderData.slug) : undefined;
    const t = s
      ? `${s.title} | ${clinicConfig.doctorName}, Gynaecologist in Mumbai`
      : `Service | ${clinicConfig.doctorName}`;
    return {
      meta: [
        { title: t },
        {
          name: "description",
          content: s?.intro ?? "Obstetric and gynaecological care in Mumbai.",
        },
        { property: "og:title", content: t },
        { property: "og:description", content: s?.short ?? "" },
      ],
    };
  },
  component: ServiceDetail,
  notFoundComponent: () => (
    <Section>
      <h1 className="text-4xl font-medium">Service not found</h1>
      <p className="mt-3 text-muted-foreground">That service page does not exist.</p>
      <Link to="/services" className="mt-6 inline-flex font-semibold text-primary hover:underline">
        See all services
      </Link>
    </Section>
  ),
});

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-medium md:text-3xl">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-lg text-foreground/90">
            <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-primary">
              <Check className="size-4" aria-hidden="true" />
            </span>
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceDetail() {
  const { slug } = Route.useLoaderData();
  const service = getService(slug)!;
  const { title, short, icon: Icon, intro, offers, whenToVisit, expect } = service;
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero
        title={title}
        description={short}
        crumbs={[{ label: "Services", to: "/services" }, { label: title }]}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <article>
            <ServiceImage
              key={slug}
              slug={slug}
              title={title}
              className="mb-8 rounded-2xl border border-line"
            />
            <p className="max-w-[62ch] text-xl leading-relaxed text-foreground/90">{intro}</p>
            <Block title="What this includes" items={offers} />
            <Block title="When to book a visit" items={whenToVisit} />
            <Block title="What to expect" items={expect} />
          </article>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-white p-6">
              <span className="grid size-12 place-items-center rounded-xl bg-accent text-primary">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-2xl font-medium">Talk to us about {title.toLowerCase()}</h2>
              <p className="mt-2 text-muted-foreground">
                Your message opens in WhatsApp, ready to send.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <WhatsAppButton
                  message={`Hello ${clinicConfig.doctorName}, I would like to book an appointment regarding ${title}.`}
                >
                  Book on WhatsApp
                </WhatsAppButton>
                <CallButton>Call {clinicConfig.phone}</CallButton>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{clinicConfig.hours}</p>
            </div>
            <div className="rounded-2xl border border-line bg-mist p-6">
              <h2 className="font-display text-xl font-semibold text-ink">Other services</h2>
              <ul className="mt-3 divide-y divide-line">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      to="/services/$slug"
                      params={{ slug: o.slug }}
                      className="flex items-center justify-between gap-2 py-2.5 text-[0.95rem] font-medium text-ink hover:text-teal"
                    >
                      {o.title}
                      <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
