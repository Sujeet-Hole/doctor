import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, ChevronDown, ClipboardList } from "lucide-react";
import { clinicConfig } from "@/config";
import { faqs, journey } from "@/data/site";
import { PageHero, Section, SectionTitle, WhatsAppButton } from "@/components/site/ui";

export const Route = createFileRoute("/patient-guide")({
  head: () => ({
    meta: [
      { title: `Patient Guide & FAQs | ${clinicConfig.doctorName}` },
      {
        name: "description",
        content:
          "What to expect at each stage of a woman's health journey, what to bring to your first visit, and answers to common questions.",
      },
      { property: "og:title", content: "Patient guide and FAQs" },
      {
        property: "og:description",
        content: "What to expect, what to bring, and common questions answered.",
      },
    ],
  }),
  component: PatientGuide,
});

const bring = [
  "Previous reports, scans, and prescriptions",
  "A list of medicines and supplements you take",
  "The date of your last period",
  "Questions you want to ask, written down",
];

function PatientGuide() {
  return (
    <>
      <PageHero
        title="Patient guide"
        description="What to expect at every stage, how to prepare for your visit, and answers to common questions."
        crumbs={[{ label: "Patient Guide" }]}
      />

      <Section>
        <SectionTitle
          title="Her journey"
          description="From first periods to menopause, the care you can expect at each stage."
        />
        <ol className="relative max-w-3xl space-y-8 border-l-2 border-teal/25 pl-8 md:pl-10">
          {journey.map(({ title, summary, icon: Icon, points }, i) => (
            <li key={title} className="relative">
              <span
                className="absolute -left-[3.15rem] top-0 grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-white md:-left-[3.4rem]"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <div className="flex items-center gap-2 text-teal">
                <Icon className="size-5" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold text-ink">{title}</h3>
              </div>
              <p className="mt-1 text-muted-foreground">{summary}</p>
              <ul className="mt-3 space-y-1.5">
                {points.map((p) => (
                  <li key={p} className="flex gap-2 text-foreground/90">
                    <span
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal"
                      aria-hidden="true"
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="tint">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
            <h2 className="flex items-center gap-3 text-2xl font-medium">
              <ClipboardList className="size-6 text-teal" aria-hidden="true" />
              Before your first visit
            </h2>
            <ul className="mt-4 space-y-2.5">
              {bring.map((b) => (
                <li key={b} className="flex gap-3">
                  <span
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal"
                    aria-hidden="true"
                  />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#e6b8b2] bg-[#fdf3f1] p-6 md:p-8">
            <h2 className="flex items-center gap-3 text-2xl font-medium">
              <AlertTriangle className="size-6 text-destructive" aria-hidden="true" />
              In an emergency
            </h2>
            <p className="mt-4 text-foreground/90">
              Heavy bleeding, severe pain, reduced baby movements, or feeling seriously unwell needs
              urgent care. Go to your nearest hospital or call <strong>112</strong> straight away.
              Do not wait for an appointment.
            </p>
          </div>
        </div>
      </Section>

      <Section id="faq">
        <SectionTitle title="Frequently asked questions" />
        <div className="max-w-3xl divide-y divide-line rounded-2xl border border-line bg-white">
          {faqs.map((f, i) => (
            <details key={f.question} open={i === 0} className="px-5">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 text-lg font-semibold text-ink">
                {f.question}
                <ChevronDown
                  className="faq-chevron size-5 shrink-0 text-teal transition-transform"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <p className="text-lg font-medium text-ink">Another question?</p>
          <WhatsAppButton message="Hello, I have a question before booking.">
            Ask on WhatsApp
          </WhatsAppButton>
        </div>
      </Section>
    </>
  );
}
