import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { clinicConfig, phoneHref } from "@/config";
import { faqs, journey, services, testimonials } from "@/data/site";
import {
  CallButton,
  DoctorPhoto,
  Section,
  SectionTitle,
  ServiceImage,
  WhatsAppButton,
} from "@/components/site/ui";

const title = "Dr. Name | Obstetrician & Gynaecologist in Mumbai";
const description =
  "Compassionate obstetric and gynaecological care for pregnancy, fertility, and every stage of a woman's health in Mumbai. Book on WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Home,
});

const quickHelp = [
  { label: "I’m pregnant", to: "/services/$slug", slug: "pregnancy-care" },
  { label: "Trying to conceive", to: "/services/$slug", slug: "ivf-fertility" },
  { label: "Irregular or painful periods", to: "/conditions" },
  { label: "Teen health", to: "/services/$slug", slug: "adolescent-health" },
  { label: "Contraception", to: "/services/$slug", slug: "family-planning" },
  { label: "Menopause", to: "/services/$slug", slug: "menopause-hrt" },
] as const;

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-mist to-background">
      <div className="container-x grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
        <div>
          <p className="rise mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-primary">
            <span className="size-2 rounded-full bg-wa" aria-hidden="true" />
            Now booking on WhatsApp · {clinicConfig.city}
          </p>
          <h1 className="rise rise-2 text-[2.6rem] font-medium leading-[1.05] md:text-6xl lg:text-[4.1rem]">
            Compassionate care for every stage of her life
          </h1>
          <p className="rise rise-3 mt-5 max-w-[52ch] text-lg text-muted-foreground md:text-xl">
            Pregnancy, delivery, fertility, periods, and menopause, with a doctor who listens first
            and explains everything clearly.
          </p>
          <div className="rise rise-3 mt-7 flex flex-wrap gap-3">
            <WhatsAppButton>Book on WhatsApp</WhatsAppButton>
            <CallButton>Call now</CallButton>
          </div>
          <dl className="rise rise-3 mt-9 grid max-w-xl grid-cols-1 gap-4 border-t border-line pt-6 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-muted-foreground">Clinic hours</dt>
              <dd className="mt-0.5 font-semibold text-ink">Mon – Sat, 9 AM – 6 PM</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Location</dt>
              <dd className="mt-0.5 font-semibold text-ink">{clinicConfig.city}, Maharashtra</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Appointments</dt>
              <dd className="mt-0.5 font-semibold text-ink">Call or WhatsApp</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <DoctorPhoto className="aspect-[5/4] w-full sm:aspect-[4/5]" />
          <div className="absolute -bottom-5 left-4 right-4 rounded-xl border border-line bg-white p-4 shadow-lg shadow-ink/10 sm:left-auto sm:right-[-1rem] sm:w-72">
            <p className="font-display text-lg font-semibold text-ink">{clinicConfig.doctorName}</p>
            <p className="text-sm text-muted-foreground">{clinicConfig.qualification}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-ink">
              <ShieldCheck className="size-4 text-teal" aria-hidden="true" />
              {clinicConfig.yearsExperience}+ years in women’s health
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuickHelp() {
  return (
    <section className="border-b border-line bg-background py-10">
      <div className="container-x">
        <h2 className="mb-5 font-display text-2xl font-medium">What brings you in today?</h2>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {quickHelp.map((q) => (
            <li key={q.label}>
              {"slug" in q ? (
                <Link
                  to={q.to}
                  params={{ slug: q.slug }}
                  className="flex h-full min-h-16 items-center justify-between gap-2 rounded-xl border border-line bg-white px-4 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:border-teal hover:bg-accent"
                >
                  {q.label}
                  <ArrowRight className="size-4 shrink-0 text-teal" aria-hidden="true" />
                </Link>
              ) : (
                <Link
                  to={q.to}
                  className="flex h-full min-h-16 items-center justify-between gap-2 rounded-xl border border-line bg-white px-4 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:border-teal hover:bg-accent"
                >
                  {q.label}
                  <ArrowRight className="size-4 shrink-0 text-teal" aria-hidden="true" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <DoctorPhoto className="mx-auto aspect-[4/5] w-full max-w-sm lg:max-w-none" />
        <div>
          <h2 className="text-3xl font-medium leading-tight md:text-4xl">
            Meet {clinicConfig.doctorName}
          </h2>
          <p className="mt-1 font-medium text-teal">{clinicConfig.qualification}</p>
          <p className="mt-4 max-w-[62ch] text-lg text-muted-foreground">
            With over {clinicConfig.yearsExperience} years of experience, {clinicConfig.doctorName}{" "}
            provides evidence-informed care for women from adolescence to motherhood and menopause.
            Every plan begins with listening, and with clear conversations about what matters to
            you.
          </p>
          <dl className="mt-7 grid max-w-xl grid-cols-3 gap-4 border-y border-line py-5">
            <div>
              <dd className="font-display text-3xl font-semibold text-ink">
                {clinicConfig.yearsExperience}+
              </dd>
              <dt className="text-sm text-muted-foreground">Years of experience</dt>
            </div>
            <div>
              <dd className="font-display text-3xl font-semibold text-ink">
                {clinicConfig.deliveries}
              </dd>
              <dt className="text-sm text-muted-foreground">Deliveries</dt>
            </div>
            <div>
              <dd className="font-display text-3xl font-semibold text-ink">9</dd>
              <dt className="text-sm text-muted-foreground">Areas of care</dt>
            </div>
          </dl>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            Read more about the doctor <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Section>
  );
}

function ServicesPreview() {
  return (
    <Section tone="tint">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <SectionTitle
          className="!mb-0"
          title="Our services"
          description="Pregnancy, surgery, fertility, and every stage in between."
        />
        <Link
          to="/services"
          className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
        >
          View all services <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ slug, title, short }) => (
          <li key={slug}>
            <Link
              to="/services/$slug"
              params={{ slug }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-colors hover:border-teal"
            >
              <ServiceImage slug={slug} title={title} />
              <span className="block p-5">
                <span className="block font-display text-xl font-semibold text-ink group-hover:text-teal">
                  {title}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{short}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Learn more <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function CareStages() {
  return (
    <Section>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <SectionTitle
          className="!mb-0"
          title="Care that grows with you"
          description="From first periods to menopause, guidance for the moments that shape your health."
        />
        <Link
          to="/patient-guide"
          className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
        >
          See the full guide <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <ol className="grid gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {journey.map(({ title, summary, icon: Icon, points }, i) => (
          <li key={title} className="relative border-t-2 border-teal/30 pt-5">
            <span
              className="absolute -top-[1.05rem] left-0 grid size-8 place-items-center rounded-full bg-primary text-sm font-semibold text-white"
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div className="flex items-center gap-2 text-teal">
              <Icon className="size-5" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
            </div>
            <p className="mt-2 text-muted-foreground">{summary}</p>
            <ul className="mt-3 space-y-1 text-sm text-foreground/85">
              {points.map((p) => (
                <li key={p} className="flex gap-2">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-teal"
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
  );
}

function HowItWorks() {
  const steps = [
    {
      icon: MessageCircle,
      title: "Message us on WhatsApp",
      text: "Tell us what you need. Your message opens ready to send, so there is nothing to fill in.",
    },
    {
      icon: CalendarDays,
      title: "Get your appointment slot",
      text: "We reply during clinic hours and confirm a day and time that suits you.",
    },
    {
      icon: MapPin,
      title: "Visit the clinic",
      text: "Bring previous reports and a list of any medicines. Your doctor will take it from there.",
    },
  ];
  return (
    <Section tone="dark">
      <SectionTitle
        light
        title="Booking takes a minute"
        description="Direct and simple: no forms, no waiting on hold."
      />
      <ol className="grid gap-5 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-white font-semibold text-primary">
                {i + 1}
              </span>
              <Icon className="size-5 text-white/80" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold !text-white">{title}</h3>
            <p className="mt-1.5 text-white/75">{text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-wrap gap-3">
        <WhatsAppButton variant="light">Start on WhatsApp</WhatsAppButton>
        <CallButton variant="light">Prefer to call?</CallButton>
      </div>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section tone="tint">
      <SectionTitle
        title="What our patients say"
        description="Sample reviews for demo only. Real patient feedback will go here."
      />
      <ul className="grid gap-5 md:grid-cols-3">
        {testimonials.map(({ text, name }) => (
          <li key={name} className="rounded-2xl border border-line bg-white p-6">
            <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-4 fill-[#d9a441] text-[#d9a441]" aria-hidden="true" />
              ))}
            </div>
            <p className="mt-4 text-foreground">“{text}”</p>
            <p className="mt-4 text-sm font-semibold text-primary">{name}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Visit() {
  return (
    <Section>
      <SectionTitle
        title="Visit the clinic"
        description="Find us, check the hours, or message before you come."
      />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-line bg-white p-6">
          <ul className="space-y-5">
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
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={clinicConfig.mapDirectionsUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg bg-primary px-5 font-semibold text-white hover:bg-ink"
            >
              <Navigation className="size-5" aria-hidden="true" />
              Get directions
            </a>
            <WhatsAppButton
              variant="outline"
              message="Hello, I would like to know the clinic timings."
            >
              WhatsApp
            </WhatsAppButton>
          </div>
        </div>
        <div className="min-h-[18rem] overflow-hidden rounded-2xl border border-line bg-muted">
          <iframe
            src={clinicConfig.mapEmbedUrl}
            title={`Map to ${clinicConfig.address}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full min-h-[18rem]"
          />
        </div>
      </div>
    </Section>
  );
}

function FaqPreview() {
  return (
    <Section tone="tint">
      <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <h2 className="text-3xl font-medium leading-tight md:text-4xl">Common questions</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Quick answers before you book. Anything else, just message us.
          </p>
          <Link
            to="/patient-guide"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            All questions <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="divide-y divide-line rounded-2xl border border-line bg-white">
          {faqs
            .filter((_, idx) => [1, 0, 2, 7].includes(idx))
            .map((f, i) => (
              <details key={f.question} open={i === 0} className="group px-5">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-4 font-semibold text-ink">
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
      </div>
    </Section>
  );
}

function FinalCta() {
  return (
    <section className="bg-ink py-14 text-white md:py-16">
      <div className="container-x flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-medium leading-tight !text-white md:text-4xl">
            Your health deserves expert, compassionate care
          </h2>
          <p className="mt-2 text-white/75">
            Message us today and we will confirm your appointment.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton variant="light">WhatsApp us</WhatsAppButton>
          <CallButton variant="light">Call the clinic</CallButton>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <QuickHelp />
      <AboutPreview />
      <ServicesPreview />
      <CareStages />
      <HowItWorks />
      <Testimonials />
      <Visit />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
