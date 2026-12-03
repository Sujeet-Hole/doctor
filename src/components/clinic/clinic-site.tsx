import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  Baby,
  Bot,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  ChevronDown,
  CircleDot,
  ClipboardCheck,
  Droplets,
  Flower2,
  HandHeart,
  Handshake,
  Heart,
  HeartHandshake,
  HeartPulse,
  Hospital,
  Instagram,
  Facebook,
  Linkedin,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  TestTube,
  Users,
  UserRound,
  X,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { clinicConfig, phoneHref, whatsappHref } from "@/config";
import adolescentImage from "@/assets/adolescent-health.webp.asset.json";
import aboutImage from "@/assets/doctor-about.webp.asset.json";
import heroImage from "@/assets/doctor-hero.webp.asset.json";
import familyPlanningImage from "@/assets/family-planning.webp.asset.json";
import ivfImage from "@/assets/ivf-fertility.webp.asset.json";
import surgeryImage from "@/assets/laparoscopic-robotic.webp.asset.json";
import menopauseImage from "@/assets/menopause-wellness.webp.asset.json";
import cesareanImage from "@/assets/cesarean-delivery.webp.asset.json";
import instrumentImage from "@/assets/instrument-delivery.webp.asset.json";
import deliveryImage from "@/assets/normal-delivery.webp.asset.json";
import ultrasoundImage from "@/assets/ultrasound-pregnancy.webp.asset.json";

type ContactLinkProps = {
  href: string;
  icon: LucideIcon;
  children: React.ReactNode;
  variant?: "default" | "outline";
  className?: string;
  external?: boolean;
};

function ContactLink({
  href,
  icon: Icon,
  children,
  variant = "default",
  className = "",
  external = false,
}: ContactLinkProps) {
  return (
    <Button
      asChild
      variant={variant === "default" ? "default" : "outline"}
      className={`clinic-button ${variant === "outline" ? "clinic-button-outline" : ""} ${className}`}
    >
      <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
        <Icon aria-hidden="true" />
        <span>{children}</span>
      </a>
    </Button>
  );
}

function MedicalImage({
  src,
  alt,
  icon: Icon,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  icon: LucideIcon;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`clinic-service-image ${className}`}>
      {failed ? (
        <div className="clinic-image-fallback" role="img" aria-label={alt}>
          <Icon aria-hidden="true" />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Services", "services"],
  ["Conditions", "conditions"],
  ["Journey", "journey"],
  ["Visit", "visit"],
  ["FAQ", "faq"],
] as const;

function ClinicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="clinic-sticky-nav">
      <div className="clinic-nav-panel flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#home" className="clinic-wordmark clinic-display" aria-label={`${clinicConfig.doctorName}, home`}>
          {clinicConfig.doctorName}
        </a>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="clinic-nav-link">
              {label}
            </a>
          ))}
        </nav>
        <div className="hidden xl:block">
          <ContactLink href={whatsappHref} icon={MessageCircle} external className="clinic-nav-cta">
            Book on WhatsApp
          </ContactLink>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="clinic-icon-button xl:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.nav
            className="clinic-mobile-menu xl:hidden"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <ContactLink href={whatsappHref} icon={MessageCircle} external className="mt-2 w-full">
              Book on WhatsApp
            </ContactLink>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = true,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}) {
  return (
    <motion.div
      className={`mb-10 ${centered ? "mx-auto text-center" : "text-left"} max-w-3xl`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow ? <p className={`clinic-eyebrow ${light ? "clinic-eyebrow-light" : ""}`}>{eyebrow}</p> : null}
      <h2 className={`clinic-display clinic-section-title ${light ? "clinic-dark-title" : ""}`}>{title}</h2>
      <motion.div
        aria-hidden="true"
        className={`clinic-heading-rule ${centered ? "mx-auto" : ""}`}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      />
      {description ? (
        <p className={`mt-4 max-w-[65ch] text-base leading-relaxed md:text-lg ${light ? "clinic-light-copy" : "text-muted-foreground"} ${centered ? "mx-auto" : ""}`}>
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.7 });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      setCount(value);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, value, visible]);

  return <span ref={ref}>{count.toLocaleString("en-IN")}{suffix}</span>;
}

const trustItems: {
  icon: LucideIcon;
  value?: number;
  suffix?: string;
  label: string;
  detail?: string;
}[] = [
  { icon: CalendarDays, value: 15, suffix: "+", label: "Years of experience" },
  { icon: Baby, value: 5000, suffix: "+", label: "Deliveries" },
  { icon: Bot, label: "Laparoscopic & robotic", detail: "Surgery" },
  { icon: Sparkles, label: "IVF & fertility", detail: "Care" },
];

const services: {
  title: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  description: string;
  bullets: string[];
}[] = [
  {
    title: "Normal Delivery",
    icon: Baby,
    image: deliveryImage.url,
    alt: "A calm, modern labour room prepared for a normal delivery",
    description: "Steady guidance and supportive care through labour and birth.",
    bullets: ["Labour and birth support", "High-risk pregnancy care", "Postnatal follow-up"],
  },
  {
    title: "Cesarean Delivery",
    icon: Hospital,
    image: cesareanImage.url,
    alt: "A bright, clean modern operating theatre prepared for delivery care",
    description: "Clear preparation and considered support before and after a caesarean birth.",
    bullets: ["Planned birth discussions", "Thoughtful preparation", "Recovery guidance"],
  },
  {
    title: "Instrument Delivery",
    icon: Stethoscope,
    image: instrumentImage.url,
    alt: "A modern delivery suite with an orderly clinical equipment trolley",
    description: "Calm, attentive care when an assisted delivery is recommended.",
    bullets: ["Birth options explained", "Close labour monitoring", "Support through recovery"],
  },
  {
    title: "Ultrasound & Pregnancy Care",
    icon: ScanLine,
    image: ultrasoundImage.url,
    alt: "An ultrasound machine in a pregnancy clinic, with no patient visible",
    description: "Pregnancy visits and scans with clear, reassuring guidance.",
    bullets: ["Antenatal visits", "Pregnancy ultrasound", "High-risk monitoring"],
  },
  {
    title: "Laparoscopic & Robotic Surgery",
    icon: Bot,
    image: surgeryImage.url,
    alt: "A modern operating theatre with a laparoscopy tower and robotic surgical system",
    description: "Advanced minimally invasive options tailored to your diagnosis.",
    bullets: ["Minimally invasive options", "Gynaecologic procedures", "Personal recovery plan"],
  },
  {
    title: "IVF & Fertility",
    icon: Sparkles,
    image: ivfImage.url,
    alt: "A softly lit embryology laboratory with a pipette and petri dish",
    description: "Thoughtful fertility evaluation and guidance through treatment choices.",
    bullets: ["Fertility evaluation", "IVF guidance", "Coordinated support"],
  },
  {
    title: "Adolescent Health",
    icon: UserRound,
    image: adolescentImage.url,
    alt: "A teenage girl speaking comfortably with a female doctor in a friendly clinic",
    description: "A respectful space for questions, periods, and growing up.",
    bullets: ["Periods and puberty", "Menstrual concerns", "PCOS awareness"],
  },
  {
    title: "Menopause, Perimenopause & HRT",
    icon: Flower2,
    image: menopauseImage.url,
    alt: "A confident middle-aged Indian woman smiling in a bright wellness setting",
    description: "Personalised support for symptoms and changing health needs.",
    bullets: ["Perimenopause and menopause", "HRT counselling", "Bone and heart health"],
  },
  {
    title: "Family Planning",
    icon: Users,
    image: familyPlanningImage.url,
    alt: "A young couple consulting with a female doctor in a warm clinic",
    description: "Private, practical guidance for your family planning decisions.",
    bullets: ["Contraception counselling", "Pre-pregnancy check-ups", "Spacing and planning"],
  },
];

const conditions: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Pregnancy Care", text: "Support through routine and higher-risk pregnancies.", icon: Baby },
  { title: "Menstrual Irregularity", text: "Guidance for changes in periods and cycles.", icon: CalendarClock },
  { title: "Family Planning", text: "Thoughtful advice on contraception and planning.", icon: Users },
  { title: "Miscarriage Care", text: "Sensitive support, answers, and follow-up care.", icon: HeartHandshake },
  { title: "Fibroid Uterus", text: "Clear assessment and a care plan shaped around you.", icon: CircleDot },
  { title: "STDs", text: "Private, respectful testing and treatment guidance.", icon: ShieldAlert },
  { title: "Vaginal Discharge", text: "Careful evaluation for comfort and peace of mind.", icon: Droplets },
  { title: "Urine Infection", text: "Assessment and treatment for urinary symptoms.", icon: TestTube },
  { title: "Sexual Health", text: "A confidential space for questions and care.", icon: Heart },
  { title: "Vaginismus", text: "Compassionate, unhurried support and options.", icon: HandHeart },
];

const journey: {
  title: string;
  summary: string;
  icon: LucideIcon;
  points: string[];
}[] = [
  {
    title: "Adolescence",
    summary: "A reassuring start, with guidance at your own pace.",
    icon: UserRound,
    points: ["First periods and menstrual guidance", "Health and hygiene", "PCOS awareness"],
  },
  {
    title: "Planning a Family",
    summary: "Supportive advice for the family you hope to build.",
    icon: HeartHandshake,
    points: ["Pre-pregnancy check-up", "Contraception options", "Fertility evaluation and IVF guidance"],
  },
  {
    title: "Pregnancy",
    summary: "Steady, informed care for you and your baby.",
    icon: Baby,
    points: ["Antenatal visits and ultrasounds", "Nutrition guidance", "High-risk monitoring"],
  },
  {
    title: "Delivery",
    summary: "A safe and supported birth, with choices explained.",
    icon: Hospital,
    points: ["Normal, caesarean, or assisted delivery", "Clear preparation", "Respectful birth support"],
  },
  {
    title: "Postnatal Care",
    summary: "Space to recover, adjust, and ask questions.",
    icon: HeartPulse,
    points: ["Recovery follow-up", "Feeding support", "Family planning after birth"],
  },
  {
    title: "Perimenopause & Menopause",
    summary: "Thoughtful care for a new stage of life.",
    icon: Flower2,
    points: ["Symptom relief and counselling", "HRT discussions", "Bone and heart health"],
  },
];

const reasons: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: CalendarDays, title: "Experienced care", description: "More than 15 years of experience in women's health." },
  { icon: Bot, title: "Advanced options", description: "Modern minimally invasive and robotic surgery options." },
  { icon: Heart, title: "Personal attention", description: "Care shaped around your needs, questions, and choices." },
  { icon: ShieldCheck, title: "Confidential by nature", description: "Your privacy and comfort are treated with care." },
];

const testimonials = [
  {
    text: "Dr. Name is kind, thoughtful, and easy to talk to. I felt reassured at every appointment.",
    name: "Priya S.",
  },
  {
    text: "From the first visit to delivery, I always knew what to expect. I felt cared for throughout.",
    name: "Neha M.",
  },
  {
    text: "I could ask questions without feeling rushed. The care and guidance meant so much to me.",
    name: "Ritu K.",
  },
];

const faqs = [
  {
    question: "When should I visit a gynaecologist?",
    answer: "You can make an appointment for routine guidance or whenever a change, concern, or question is on your mind.",
  },
  {
    question: "Is normal delivery safe for everyone?",
    answer: "The safest birth plan depends on your health and pregnancy. Your doctor will discuss the options with you as your care progresses.",
  },
  {
    question: "What happens at my first pregnancy visit?",
    answer: "Your doctor will listen to your questions, review your health history, and talk through the next steps for your care.",
  },
  {
    question: "Can I discuss fertility or IVF options?",
    answer: "Yes. An appointment can include a conversation about fertility evaluation, possible treatment choices, and what to expect next.",
  },
  {
    question: "How can I book an appointment?",
    answer: "Call the clinic or send a WhatsApp message using the buttons on this page to ask about an appointment.",
  },
];

function Hero() {
  const headline = "Compassionate Care for Every Stage of Her Life";
  const words = headline.split(" ");

  return (
    <>
      <section id="home" className="clinic-hero relative overflow-hidden">
        <div className="clinic-container relative z-10 grid min-h-[calc(100svh-5.5rem)] items-center gap-8 pb-12 pt-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-16 lg:pt-4">
          <motion.div
            className="relative z-10 max-w-3xl"
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="clinic-eyebrow mb-4">Obstetrics &amp; Gynaecology</p>
            <h1 className="clinic-display clinic-hero-title" aria-label={headline}>
              {words.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  aria-hidden="true"
                  className="mr-[0.22em] inline-block"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1 + index * 0.075, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted-foreground md:text-xl">
              From adolescence to motherhood and beyond, your health, our commitment.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ContactLink href={whatsappHref} icon={MessageCircle} external className="clinic-soft-pulse">
                Book on WhatsApp
              </ContactLink>
              <ContactLink href={phoneHref} icon={Phone} variant="outline">
                Call now
              </ContactLink>
            </div>
            <div className="mt-7 flex items-center gap-3 text-sm font-medium text-muted-foreground">
              <span className="clinic-availability-dot" aria-hidden="true" />
              <span>Thoughtful care at every stage of life</span>
            </div>
          </motion.div>

          <motion.div
            className="clinic-hero-art relative mx-auto w-full max-w-[580px] lg:max-w-none"
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="clinic-hero-blob"
              aria-hidden="true"
              animate={{ rotate: [0, 4, -2, 0], y: [0, -6, 4, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="clinic-hero-photo relative z-10"
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <MedicalImage
                src={heroImage.url}
                alt="Smiling Indian obstetrician and gynaecologist in a white coat at her clinic"
                icon={Stethoscope}
                priority
              />
            </motion.div>
            <Leaf className="clinic-hero-leaf clinic-hero-leaf-one clinic-leaf-sway" aria-hidden="true" />
            <Leaf className="clinic-hero-leaf clinic-hero-leaf-two clinic-leaf-sway" aria-hidden="true" />
            <div className="clinic-photo-caption" aria-hidden="true">
              <span className="clinic-photo-caption-icon"><Heart aria-hidden="true" /></span>
              <span>Care that listens</span>
            </div>
          </motion.div>
        </div>
        <div className="clinic-hero-decoration" aria-hidden="true" />
      </section>

      <section aria-label="Experience and areas of care" className="clinic-trust-band">
        <div className="clinic-container grid grid-cols-2 gap-y-4 py-5 md:grid-cols-4 md:py-6">
          {trustItems.map(({ icon: Icon, value, suffix = "", label, detail }, index) => (
            <motion.div
              key={label}
              className={`clinic-trust-item ${index < trustItems.length - 1 ? "md:border-r md:border-clinic-plum/15" : ""}`}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <Icon className="clinic-trust-icon" aria-hidden="true" />
              <div>
                <p className="clinic-trust-value">
                  {typeof value === "number" ? <AnimatedCounter value={value} suffix={suffix} /> : label}
                </p>
                <p className="clinic-trust-label">{typeof value === "number" ? label : detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

function About() {
  const badges: { icon: LucideIcon; label: string }[] = [
    { icon: Heart, label: "Patient-centred approach" },
    { icon: ShieldCheck, label: "Advanced treatment options" },
    { icon: Handshake, label: "Trusted by thousands" },
  ];

  return (
    <section id="about" className="clinic-section clinic-about-section">
      <div className="clinic-container grid items-center gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <motion.div
          className="clinic-about-photo-wrap relative"
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <MedicalImage
            src={aboutImage.url}
            alt="Dr. Name smiling at her desk in a welcoming women's health clinic"
            icon={Stethoscope}
            className="clinic-about-photo"
          />
          <div className="clinic-about-note">
            <CalendarCheck aria-hidden="true" />
            <span>15+ years of experience</span>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="clinic-eyebrow">A little about your doctor</p>
          <h2 className="clinic-display clinic-section-title">About {clinicConfig.doctorName}</h2>
          <p className="clinic-about-qualification">MS Obstetrics &amp; Gynaecology</p>
          <p className="mt-4 max-w-[65ch] leading-relaxed text-muted-foreground">
            With over 15 years of experience, {clinicConfig.doctorName} is dedicated to compassionate, evidence-informed care for women at every stage of life—from adolescence to motherhood and menopause.
          </p>
          <p className="mt-3 max-w-[65ch] leading-relaxed text-muted-foreground">
            From preventive visits to advanced treatment options, every plan begins with listening and clear conversations about what matters to you.
          </p>
          <div className="clinic-about-badges mt-7 grid gap-3 sm:grid-cols-3">
            {badges.map(({ icon: Icon, label }) => (
              <div className="clinic-about-badge" key={label}>
                <Icon aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="clinic-section clinic-services-section">
      <div className="clinic-container">
        <SectionHeading
          eyebrow="Care tailored to you"
          title="Our Services"
          description="Experienced, thoughtful care for pregnancy, gynaecology, fertility, and every stage in between."
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {services.map(({ title, icon: Icon, image, alt, description, bullets }, index) => (
            <motion.article
              key={title}
              className="clinic-service-card clinic-service-card group overflow-hidden p-3 sm:p-4"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <MedicalImage src={image} alt={alt} icon={Icon} className="clinic-service-card-image aspect-[3/2]" />
              <div className="flex items-start gap-3 px-1 pb-1 pt-4 sm:px-2">
                <span className="clinic-icon-tile mt-0.5 shrink-0"><Icon aria-hidden="true" /></span>
                <div className="min-w-0">
                  <h3 className="clinic-card-title">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  <ul className="clinic-service-bullets mt-3 space-y-1.5">
                    {bullets.map((bullet) => (
                      <li key={bullet}><span aria-hidden="true" />{bullet}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Conditions() {
  return (
    <section id="conditions" className="clinic-section clinic-conditions-section">
      <div className="clinic-container">
        <SectionHeading
          eyebrow="Here for your questions"
          title="Conditions We Treat"
          description="Care starts with a conversation. Whatever brings you in, you will be met with respect and clear guidance."
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {conditions.map(({ title, text, icon: Icon }, index) => (
            <motion.article
              className="clinic-condition-card p-4 sm:p-5"
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (index % 5) * 0.05 }}
            >
              <div className="clinic-icon-tile mb-3"><Icon aria-hidden="true" /></div>
              <h3 className="text-[0.98rem] font-semibold leading-snug text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </motion.article>
          ))}
        </div>
        <p className="clinic-confidential-note mt-6"><ShieldCheck aria-hidden="true" />Confidential &amp; judgement-free care</p>
      </div>
    </section>
  );
}

function Journey() {
  const lineRef = useRef<HTMLDivElement>(null);
  const visible = useInView(lineRef, { once: true, amount: 0.2 });

  return (
    <section id="journey" className="clinic-section clinic-journey-section">
      <div className="clinic-container">
        <SectionHeading
          eyebrow="Every stage, with you"
          title="Her Journey"
          description="From first periods to menopause, find thoughtful guidance through the moments that shape your health."
        />
        <div ref={lineRef} className="clinic-journey-track relative mx-auto max-w-5xl">
          <motion.div
            className="clinic-timeline-line"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            animate={visible ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <ol className="space-y-8 md:space-y-12">
            {journey.map(({ title, summary, icon: Icon, points }, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.li
                  key={title}
                  className="clinic-journey-row grid grid-cols-[3.25rem_minmax(0,1fr)] items-start gap-3 md:grid-cols-[1fr_5rem_1fr] md:gap-0"
                  initial={{ opacity: 0, y: 14, x: isLeft ? -12 : 12 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={`clinic-journey-content col-start-2 row-start-1 ${isLeft ? "md:col-start-1 md:pr-10 md:text-right" : "md:col-start-3 md:pl-10"}`}>
                    <h3 className="clinic-card-title">{title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{summary}</p>
                    <ul className={`clinic-journey-points mt-3 space-y-1.5 ${isLeft ? "md:ml-auto" : ""}`}>
                      {points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                  <div className="clinic-journey-icon col-start-1 row-start-1 md:col-start-2">
                    <span><Icon aria-hidden="true" /></span>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="clinic-section clinic-why-section">
      <div className="clinic-container">
        <SectionHeading
          eyebrow="Care you can feel good about"
          title={`Why Choose ${clinicConfig.doctorName}`}
          description="Medical expertise, clear conversations, and a personal approach to every visit."
        />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {reasons.map(({ icon: Icon, title, description }, index) => (
            <motion.article
              className="clinic-reason-item"
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
            >
              <span className="clinic-icon-tile"><Icon aria-hidden="true" /></span>
              <h3 className="clinic-card-title mt-4">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(max-width: 767px)").matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => {
        const next = (current + 1) % testimonials.length;
        const track = trackRef.current;
        if (track) track.scrollTo({ left: track.clientWidth * next, behavior: "smooth" });
        return next;
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const selectSlide = (index: number) => {
    setActive(index);
    const track = trackRef.current;
    if (track) track.scrollTo({ left: track.clientWidth * index, behavior: "smooth" });
  };

  return (
    <section className="clinic-section clinic-testimonials-section">
      <div className="clinic-container">
        <SectionHeading eyebrow="Words from our patients" title="What Our Patients Say" />
        <div className="clinic-testimonial-track" ref={trackRef} aria-label="Patient testimonials">
          {testimonials.map(({ text, name }, index) => (
            <motion.article
              className="clinic-testimonial-card p-5 sm:p-6"
              key={name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="flex gap-1" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, star) => <Star className="clinic-star" key={star} aria-hidden="true" />)}
              </div>
              <p className="mt-4 leading-relaxed text-foreground">“{text}”</p>
              <p className="mt-4 text-sm font-semibold text-clinic-plum">{name}</p>
            </motion.article>
          ))}
        </div>
        <div className="clinic-testimonial-dots" aria-label="Choose a testimonial">
          {testimonials.map(({ name }, index) => (
            <Button
              key={name}
              type="button"
              variant="ghost"
              size="icon"
              className={`clinic-carousel-dot ${active === index ? "is-active" : ""}`}
              aria-label={`Show testimonial ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => selectSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className="clinic-section clinic-visit-section">
      <div className="clinic-container">
        <SectionHeading
          eyebrow="We look forward to welcoming you"
          title="Visit Us"
          description="Find the clinic, check opening hours, or get in touch to plan a visit."
        />
        <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
          <div className="clinic-map-frame">
            <iframe
              src={clinicConfig.mapEmbedUrl}
              title={`Map to ${clinicConfig.address}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="clinic-visit-details">
            <h3 className="clinic-display clinic-card-title">Plan your visit</h3>
            <div className="clinic-visit-detail">
              <span className="clinic-icon-tile"><MapPin aria-hidden="true" /></span>
              <div><p className="clinic-detail-label">Address</p><p>{clinicConfig.address}</p></div>
            </div>
            <div className="clinic-visit-detail">
              <span className="clinic-icon-tile"><CalendarDays aria-hidden="true" /></span>
              <div><p className="clinic-detail-label">Clinic hours</p><p>{clinicConfig.hours}</p></div>
            </div>
            <div className="clinic-visit-detail">
              <span className="clinic-icon-tile"><Phone aria-hidden="true" /></span>
              <div><p className="clinic-detail-label">Call the clinic</p><a href={phoneHref}>{clinicConfig.phone}</a></div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <ContactLink href={clinicConfig.mapDirectionsUrl} icon={Navigation} external>
                Get directions
              </ContactLink>
              <ContactLink href={phoneHref} icon={Phone} variant="outline">Call</ContactLink>
              <ContactLink href={whatsappHref} icon={MessageCircle} external variant="outline">WhatsApp</ContactLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer, index }: { question: string; answer: string; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const answerId = `clinic-faq-answer-${index}`;

  return (
    <div className="clinic-faq-row">
      <Button
        type="button"
        variant="ghost"
        className="clinic-faq-trigger h-auto min-h-14 w-full justify-between px-1 py-4 text-left text-base font-semibold text-foreground hover:bg-transparent"
        aria-expanded={open}
        aria-controls={answerId}
        onClick={() => setOpen((current) => !current)}
      >
        <span>{question}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown aria-hidden="true" />
        </motion.span>
      </Button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={answerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-[65ch] px-1 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">{answer}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function FAQs() {
  return (
    <section id="faq" className="clinic-section clinic-faq-section">
      <div className="clinic-container grid items-start gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        <div>
          <p className="clinic-eyebrow">A few helpful answers</p>
          <h2 className="clinic-display clinic-section-title">Frequently Asked Questions</h2>
          <div className="clinic-heading-rule" />
          <p className="mt-4 max-w-[48ch] leading-relaxed text-muted-foreground">
            Have another question? Call or message the clinic and we’ll be glad to help.
          </p>
          <ContactLink href={whatsappHref} icon={MessageCircle} external className="mt-5">
            Ask on WhatsApp
          </ContactLink>
        </div>
        <div className="clinic-faq-list">
          {faqs.map(({ question, answer }, index) => (
            <FAQItem key={question} question={question} answer={answer} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCallToAction() {
  return (
    <section className="clinic-final-cta">
      <div className="clinic-container flex flex-col items-center gap-7 py-12 text-center md:flex-row md:justify-between md:py-16 md:text-left">
        <div className="max-w-3xl">
          <p className="clinic-eyebrow clinic-eyebrow-light">Here when you need us</p>
          <h2 className="clinic-display clinic-section-title clinic-dark-title">Your health deserves expert, compassionate care</h2>
        </div>
        <div className="flex shrink-0 flex-wrap justify-center gap-3">
          <ContactLink href={whatsappHref} icon={MessageCircle} external className="clinic-cta-light">
            WhatsApp us
          </ContactLink>
          <ContactLink href={phoneHref} icon={Phone} variant="outline" className="clinic-cta-light-outline">
            Call the clinic
          </ContactLink>
        </div>
      </div>
    </section>
  );
}

function ClinicFooter() {
  const socialItems: { icon: LucideIcon; label: string; href: string }[] = [
    { icon: Instagram, label: "Instagram", href: clinicConfig.socialLinks.instagram },
    { icon: Facebook, label: "Facebook", href: clinicConfig.socialLinks.facebook },
    { icon: Youtube, label: "YouTube", href: clinicConfig.socialLinks.youtube },
    { icon: Linkedin, label: "LinkedIn", href: clinicConfig.socialLinks.linkedin },
  ];

  return (
    <footer className="clinic-site-footer">
      <div className="clinic-container">
        <div className="grid gap-8 border-b border-primary-foreground/15 py-9 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-10">
          <div>
            <a href="#home" className="clinic-footer-wordmark clinic-display">{clinicConfig.doctorName}</a>
            <p className="mt-1 text-sm text-primary-foreground/75">Women's health, with you at every stage.</p>
          </div>
          <nav className="clinic-footer-nav" aria-label="Footer navigation">
            {navigation.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <div className="clinic-footer-address">
            <MapPin aria-hidden="true" />
            <span>{clinicConfig.address}</span>
          </div>
        </div>
        <div className="flex flex-col gap-5 py-5 text-sm text-primary-foreground/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {clinicConfig.doctorName}. All rights reserved.</p>
          <div className="flex items-center gap-2">
            {socialItems.map(({ icon: Icon, label, href }) => (
              <a key={label} className="clinic-social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function MobileContactBar() {
  return (
    <div className="clinic-mobile-contact-bar md:hidden">
      <ContactLink href={phoneHref} icon={Phone} className="w-full">Call</ContactLink>
      <ContactLink href={whatsappHref} icon={MessageCircle} external className="w-full">WhatsApp</ContactLink>
    </div>
  );
}

function FloatingWhatsApp() {
  return (
    <div className="clinic-floating-contact hidden md:block">
      <ContactLink href={whatsappHref} icon={MessageCircle} external aria-label="Chat on WhatsApp">
        WhatsApp
      </ContactLink>
    </div>
  );
}

function SmoothScroll() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    let disposed = false;
    let frame = 0;
    let lenis: import("lenis").default | null = null;

    void import("lenis").then(({ default: Lenis }) => {
      if (disposed) return;
      lenis = new Lenis({ duration: 0.85, smoothWheel: true });
      const animate = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
      const handleAnchorClick = (event: MouseEvent) => {
        if (!(event.target instanceof Element)) return;
        const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
        const href = anchor?.getAttribute("href");
        if (!anchor || !href || href === "#") return;
        const target = document.querySelector<HTMLElement>(href);
        if (!target) return;
        event.preventDefault();
        lenis?.scrollTo(target, { offset: -88 });
        window.history.replaceState(null, "", href);
      };
      document.addEventListener("click", handleAnchorClick);
      cleanupAnchor = () => document.removeEventListener("click", handleAnchorClick);
    });

    let cleanupAnchor = () => {};
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cleanupAnchor();
      lenis?.destroy();
    };
  }, [reducedMotion]);

  return null;
}

export default function ClinicSite() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <motion.div className="clinic-scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <ClinicHeader />
      <main>
        <Hero />
        <About />
        <Services />
        <Conditions />
        <Journey />
        <WhyChoose />
        <Testimonials />
        <Visit />
        <FAQs />
        <FinalCallToAction />
      </main>
      <ClinicFooter />
      <MobileContactBar />
      <FloatingWhatsApp />
    </MotionConfig>
  );
}