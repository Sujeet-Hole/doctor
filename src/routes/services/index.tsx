import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { clinicConfig } from "@/config";
import { services } from "@/data/site";
import { PageHero, Section, ServiceImage, WhatsAppButton } from "@/components/site/ui";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: `Services | ${clinicConfig.doctorName}, Gynaecologist in Mumbai` },
      {
        name: "description",
        content:
          "Normal and caesarean delivery, pregnancy care, laparoscopic and robotic surgery, IVF and fertility, adolescent health, menopause care, and family planning in Mumbai.",
      },
      { property: "og:title", content: "Our services" },
      {
        property: "og:description",
        content: "Obstetric and gynaecological care for every stage of life.",
      },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero
        title="Our services"
        description="Experienced, thoughtful care for pregnancy, gynaecology, fertility, and every stage in between."
        crumbs={[{ label: "Services" }]}
      />
      <Section>
        <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map(({ slug, title, short }) => (
            <li
              key={slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white"
            >
              <ServiceImage slug={slug} title={title} />
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-2xl font-medium">{title}</h2>
                <p className="mt-1.5 text-muted-foreground">{short}</p>
                <Link
                  to="/services/$slug"
                  params={{ slug }}
                  className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-primary hover:underline"
                >
                  Learn more <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-mist p-6 md:p-8">
          <div>
            <h2 className="text-2xl font-medium">Not sure which service you need?</h2>
            <p className="mt-1 text-muted-foreground">
              Describe what is worrying you and the clinic will point you in the right direction.
            </p>
          </div>
          <WhatsAppButton message="Hello, I am not sure which service I need. Could you guide me?">
            Ask on WhatsApp
          </WhatsAppButton>
        </div>
      </Section>
    </>
  );
}
