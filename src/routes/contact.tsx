import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { clinicConfig, phoneHref, whatsappLink } from "@/config";
import { PageHero, Section, WhatsAppButton } from "@/components/site/ui";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact & Appointments | ${clinicConfig.doctorName}, Mumbai` },
      {
        name: "description",
        content:
          "Book an appointment on WhatsApp or call the clinic. Find the address, opening hours, and directions.",
      },
      { property: "og:title", content: "Contact and appointments" },
      {
        property: "og:description",
        content: "Book on WhatsApp, call, or visit the clinic in Mumbai.",
      },
    ],
  }),
  component: Contact,
});

const quick = [
  {
    label: "Book an appointment",
    message: `Hello ${clinicConfig.doctorName}, I would like to book an appointment.`,
  },
  { label: "Ask about clinic timings", message: "Hello, could you tell me the clinic timings?" },
  { label: "Pregnancy care enquiry", message: "Hello, I would like to ask about pregnancy care." },
  {
    label: "Fertility consultation",
    message: "Hello, I would like to ask about a fertility consultation.",
  },
];

function Contact() {
  return (
    <>
      <PageHero
        title="Contact & appointments"
        description="The quickest way to book is WhatsApp. Choose a message below or write your own."
        crumbs={[{ label: "Contact" }]}
      />
      <Section>
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
            <h2 className="flex items-center gap-3 text-2xl font-medium">
              <MessageCircle className="size-6 text-wa" aria-hidden="true" />
              Message on WhatsApp
            </h2>
            <p className="mt-2 text-muted-foreground">
              Tap an option and WhatsApp opens with the message ready to send.
            </p>
            <ul className="mt-5 grid gap-3">
              {quick.map((q) => (
                <li key={q.label}>
                  <a
                    href={whatsappLink(q.message)}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-wa/30 px-4 font-semibold text-wa transition-colors hover:bg-wa/10"
                  >
                    {q.label}
                    <MessageCircle className="size-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <WhatsAppButton className="mt-5 w-full" message="Hello,">
              Write your own message
            </WhatsAppButton>
          </div>

          <div className="rounded-2xl border border-line bg-white p-6 md:p-8">
            <h2 className="text-2xl font-medium">Clinic details</h2>
            <ul className="mt-5 space-y-5">
              <li className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-teal" aria-hidden="true" />
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium text-ink">{clinicConfig.address}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-1 size-5 shrink-0 text-teal" aria-hidden="true" />
                <div>
                  <p className="text-sm text-muted-foreground">Clinic hours</p>
                  <p className="font-medium text-ink">{clinicConfig.hours}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-teal" aria-hidden="true" />
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href={phoneHref} className="font-medium text-ink hover:underline">
                    {clinicConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-1 size-5 shrink-0 text-teal" aria-hidden="true" />
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${clinicConfig.email}`}
                    className="font-medium text-ink hover:underline"
                  >
                    {clinicConfig.email}
                  </a>
                </div>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={phoneHref}
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-primary/30 px-5 font-semibold text-primary hover:bg-accent"
              >
                <Phone className="size-5" aria-hidden="true" />
                Call now
              </a>
              <a
                href={clinicConfig.mapDirectionsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-5 font-semibold text-white hover:bg-ink"
              >
                <Navigation className="size-5" aria-hidden="true" />
                Get directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-muted">
          <iframe
            src={clinicConfig.mapEmbedUrl}
            title={`Map to ${clinicConfig.address}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-80 w-full md:h-96"
          />
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          For emergencies, go to your nearest hospital or call 112. Do not wait for a WhatsApp
          reply.
        </p>
      </Section>
    </>
  );
}
