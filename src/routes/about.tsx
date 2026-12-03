import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Heart, MessageSquareText, ShieldCheck } from "lucide-react";
import { clinicConfig } from "@/config";
import { services } from "@/data/site";
import { DoctorPhoto, PageHero, Section, WhatsAppButton } from "@/components/site/ui";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About ${clinicConfig.doctorName} | Obstetrician & Gynaecologist in Mumbai` },
      {
        name: "description",
        content: `Meet ${clinicConfig.doctorName}, an obstetrician and gynaecologist in Mumbai providing compassionate, evidence-informed care at every stage of life.`,
      },
      { property: "og:title", content: `About ${clinicConfig.doctorName}` },
      {
        property: "og:description",
        content: "Compassionate, evidence-informed women’s health care in Mumbai.",
      },
    ],
  }),
  component: About,
});

const principles = [
  {
    icon: MessageSquareText,
    title: "Listening first",
    text: "Every visit starts with your questions and your story, not a checklist.",
  },
  {
    icon: Heart,
    title: "Clear explanations",
    text: "You hear the options, the reasons, and the trade-offs in plain language.",
  },
  {
    icon: ShieldCheck,
    title: "Private and respectful",
    text: "A confidential, judgement-free space for every topic, however personal.",
  },
];

function About() {
  return (
    <>
      <PageHero
        title={`About ${clinicConfig.doctorName}`}
        description="Women’s health care built on listening, clear explanations, and respect."
        crumbs={[{ label: "About" }]}
      />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <DoctorPhoto className="mx-auto aspect-[4/5] w-full max-w-sm lg:sticky lg:top-28 lg:max-w-none lg:self-start" />
          <div>
            <h2 className="text-3xl font-medium md:text-4xl">{clinicConfig.specialty}</h2>
            <p className="mt-1 font-medium text-teal">{clinicConfig.qualification}</p>
            <div className="mt-5 space-y-4 text-lg text-muted-foreground">
              <p>
                With over {clinicConfig.yearsExperience} years of experience,{" "}
                {clinicConfig.doctorName} is dedicated to compassionate, evidence-informed care for
                women at every stage of life, from adolescence to motherhood and menopause.
              </p>
              <p>
                From preventive visits to advanced treatment options, every plan begins with
                listening and a clear conversation about what matters to you.
              </p>
            </div>

            <h3 className="mt-10 text-2xl font-medium">How care works here</h3>
            <ul className="mt-5 grid gap-4 sm:grid-cols-3">
              {principles.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-2xl border border-line bg-white p-5">
                  <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-3 font-display text-lg font-semibold text-ink">{title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>

            <h3 className="mt-10 text-2xl font-medium">Areas of care</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:border-teal hover:bg-accent"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl bg-mist p-6">
              <p className="basis-full text-lg font-medium text-ink sm:flex-1 sm:basis-0">
                Have a question for {clinicConfig.doctorName}? Message the clinic directly.
              </p>
              <WhatsAppButton message={`Hello ${clinicConfig.doctorName}, I have a question.`}>
                Ask on WhatsApp
              </WhatsAppButton>
            </div>
            <Link
              to="/services"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
            >
              Explore all services <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
