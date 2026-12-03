import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, ShieldCheck } from "lucide-react";
import { clinicConfig, whatsappLink } from "@/config";
import { conditionGroups } from "@/data/site";
import { PageHero, Section, WhatsAppButton } from "@/components/site/ui";

export const Route = createFileRoute("/conditions")({
  head: () => ({
    meta: [
      { title: `Conditions We Treat | ${clinicConfig.doctorName}, Gynaecologist in Mumbai` },
      {
        name: "description",
        content:
          "Pregnancy care, menstrual irregularity, fibroids, miscarriage care, infections, and sexual health: confidential, respectful gynaecological care in Mumbai.",
      },
      { property: "og:title", content: "Conditions we treat" },
      { property: "og:description", content: "Confidential, judgement-free gynaecological care." },
    ],
  }),
  component: Conditions,
});

function Conditions() {
  return (
    <>
      <PageHero
        title="Conditions we treat"
        description="Care starts with a conversation. Whatever brings you in, you will be met with respect and clear guidance."
        crumbs={[{ label: "Conditions" }]}
      />
      <Section>
        <div className="space-y-14">
          {conditionGroups.map((g) => (
            <div key={g.heading}>
              <h2 className="text-2xl font-medium md:text-3xl">{g.heading}</h2>
              <p className="mt-1 text-muted-foreground">{g.blurb}</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map(({ title, text, icon: Icon }) => (
                  <li
                    key={title}
                    className="flex flex-col rounded-2xl border border-line bg-white p-5"
                  >
                    <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold text-ink">{title}</h3>
                    <p className="mt-1 text-muted-foreground">{text}</p>
                    <a
                      href={whatsappLink(
                        `Hello ${clinicConfig.doctorName}, I would like to ask about ${title}.`,
                      )}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-wa hover:underline"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      Ask about this on WhatsApp
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-mist p-6 md:p-8">
          <p className="flex items-center gap-3 text-lg font-medium text-ink">
            <ShieldCheck className="size-6 text-teal" aria-hidden="true" />
            Confidential and judgement-free care
          </p>
          <WhatsAppButton message="Hello, I would like to book a confidential consultation.">
            Book a private consultation
          </WhatsAppButton>
        </div>
      </Section>
    </>
  );
}
