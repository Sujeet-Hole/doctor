import {
  Baby,
  Bone,
  CalendarClock,
  Droplets,
  Flower2,
  Heart,
  HeartHandshake,
  HeartPulse,
  Hospital,
  ScanLine,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  TestTube,
  Users,
  UserRound,
  Scissors,
  CircleDot,
  HandHeart,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  intro: string;
  offers: string[];
  whenToVisit: string[];
  expect: string[];
};

export const services: Service[] = [
  {
    slug: "normal-delivery",
    title: "Normal Delivery",
    short: "Steady guidance and supportive care through labour and birth.",
    icon: Baby,
    intro:
      "For many healthy pregnancies, a vaginal birth is a safe and rewarding option. Your doctor follows your labour closely and explains each decision as it comes up, so you always know what is happening and why.",
    offers: [
      "Birth-plan conversations during pregnancy",
      "Close monitoring of mother and baby through labour",
      "Discussion of pain-relief options",
      "Support for first-time and repeat births",
      "Postnatal check-up and feeding guidance",
    ],
    whenToVisit: [
      "Early in pregnancy, to plan where and how you would like to give birth",
      "If you are unsure whether a normal delivery is right for you",
      "If you have had a previous caesarean and want to discuss your options",
    ],
    expect: [
      "A clear discussion of your health history and any risk factors",
      "Guidance on when to come to the hospital and what to carry",
      "Regular updates from your doctor during labour",
    ],
  },
  {
    slug: "cesarean-delivery",
    title: "Cesarean Delivery",
    short: "Clear preparation and considered support before and after a caesarean birth.",
    icon: Hospital,
    intro:
      "A caesarean birth may be planned in advance or become the safest option during labour. Either way, you will be told what is recommended, why, and what recovery looks like.",
    offers: [
      "Counselling for planned caesarean births",
      "Pre-operative tests and preparation",
      "Care and monitoring after surgery",
      "Wound care and recovery guidance",
      "Planning for future pregnancies",
    ],
    whenToVisit: [
      "When a caesarean has been advised and you want to understand why",
      "If you have had a caesarean before and are planning another pregnancy",
      "If you would like a second conversation about your birth options",
    ],
    expect: [
      "A plain-language explanation of the procedure and its risks",
      "A checklist for the days before and after surgery",
      "Follow-up visits to check your recovery",
    ],
  },
  {
    slug: "instrument-delivery",
    title: "Instrument-Assisted Delivery",
    short: "Calm, attentive care when an assisted delivery is recommended.",
    icon: Stethoscope,
    intro:
      "Sometimes a little help is needed to complete a vaginal birth. When forceps or a vacuum device is the safest choice, your doctor explains the reason and keeps you informed throughout.",
    offers: [
      "Explanation of when assisted delivery may be advised",
      "Close monitoring of labour and baby's wellbeing",
      "Immediate postnatal care for mother and baby",
      "Recovery support and follow-up",
    ],
    whenToVisit: [
      "If you would like to understand every birth possibility before labour",
      "If you had an assisted birth before and have questions about the next one",
    ],
    expect: [
      "Birth options explained ahead of time wherever possible",
      "Respectful communication during labour",
      "Guidance on healing and pelvic-floor recovery afterwards",
    ],
  },
  {
    slug: "pregnancy-care",
    title: "Pregnancy Care & Ultrasound",
    short: "Pregnancy visits and scans with clear, reassuring guidance.",
    icon: ScanLine,
    intro:
      "Good antenatal care is a series of small, regular conversations. Visits, scans, and tests are planned around you and your baby, with extra attention when a pregnancy needs closer monitoring.",
    offers: [
      "Antenatal check-ups through all three trimesters",
      "Pregnancy ultrasound scans",
      "Monitoring of higher-risk pregnancies",
      "Nutrition and supplement guidance",
      "Vaccination and screening advice",
    ],
    whenToVisit: [
      "As soon as you confirm a pregnancy",
      "If you have a medical condition or a previous pregnancy complication",
      "Any time you notice a change that worries you",
    ],
    expect: [
      "A first visit that covers your history, tests, and next steps",
      "Scans explained as they happen",
      "A schedule of upcoming visits so you always know what is next",
    ],
  },
  {
    slug: "laparoscopic-robotic-surgery",
    title: "Laparoscopic & Robotic Surgery",
    short: "Advanced minimally invasive options tailored to your diagnosis.",
    icon: Scissors,
    intro:
      "Keyhole techniques use small cuts instead of one large incision, which often means less pain and a quicker return to routine. Whether this is right for you depends on your diagnosis, and your doctor will talk through every option.",
    offers: [
      "Assessment of whether minimally invasive surgery suits your condition",
      "Surgery for conditions such as fibroids, ovarian cysts, and endometriosis",
      "Clear explanation of alternatives to surgery",
      "Recovery planning tailored to the procedure",
    ],
    whenToVisit: [
      "If surgery has been suggested and you want to explore minimally invasive options",
      "If you have long-standing pelvic pain or heavy periods",
      "If you would like a second opinion before deciding",
    ],
    expect: [
      "A review of your scans and reports",
      "An honest discussion of benefits, risks, and alternatives",
      "A written plan for before and after the procedure",
    ],
  },
  {
    slug: "ivf-fertility",
    title: "IVF & Fertility",
    short: "Thoughtful fertility evaluation and guidance through treatment choices.",
    icon: Sparkles,
    intro:
      "Trying to conceive can feel uncertain. A fertility consultation looks at both partners, explains what the tests mean, and lays out the options in an order that makes sense for you.",
    offers: [
      "Fertility evaluation for couples",
      "Ovulation tracking and cycle assessment",
      "Guidance on IUI and IVF",
      "Coordinated support with laboratory and counselling teams",
    ],
    whenToVisit: [
      "If you have been trying to conceive for a year without success (six months if you are over 35)",
      "If you have irregular cycles or a known condition that may affect fertility",
      "If you want to understand your options before starting treatment",
    ],
    expect: [
      "An unhurried first conversation about your history and goals",
      "A step-by-step plan of tests and treatment choices",
      "Realistic guidance, with no promises beyond what the evidence supports",
    ],
  },
  {
    slug: "adolescent-health",
    title: "Adolescent Health",
    short: "A respectful space for questions about periods, puberty, and growing up.",
    icon: UserRound,
    intro:
      "Growing up brings questions that are hard to ask. Teenagers and their parents can talk openly with the doctor about periods, hygiene, and body changes, in a setting where nothing is awkward.",
    offers: [
      "Guidance on first periods and menstrual health",
      "Assessment of painful or irregular periods",
      "PCOS awareness and care",
      "Vaccination advice, including HPV",
    ],
    whenToVisit: [
      "If periods have not started by 15, or are very painful, heavy, or irregular",
      "If there are concerns about weight, acne, or excess hair growth",
      "If you simply want reliable answers about growing up",
    ],
    expect: [
      "A relaxed conversation, with parents present or not, as the teenager prefers",
      "Simple, accurate explanations",
      "A plan that the whole family understands",
    ],
  },
  {
    slug: "menopause-hrt",
    title: "Menopause, Perimenopause & HRT",
    short: "Personalised support for symptoms and changing health needs.",
    icon: Flower2,
    intro:
      "Hot flushes, poor sleep, mood changes, and irregular bleeding can start years before periods stop. Care at this stage means understanding your symptoms and weighing up the choices, including hormone replacement therapy.",
    offers: [
      "Assessment of perimenopause and menopause symptoms",
      "Counselling on hormone replacement therapy (HRT) and alternatives",
      "Bone and heart health advice",
      "Screening and routine check-ups",
    ],
    whenToVisit: [
      "If symptoms are affecting sleep, mood, work, or relationships",
      "If you have bleeding after menopause (this should always be checked)",
      "If you want to understand the pros and cons of HRT",
    ],
    expect: [
      "A review of symptoms, history, and risk factors",
      "A balanced explanation of treatment options",
      "Regular follow-up to adjust the plan",
    ],
  },
  {
    slug: "family-planning",
    title: "Family Planning",
    short: "Private, practical guidance for your family planning decisions.",
    icon: Users,
    intro:
      "Whether you want to prevent a pregnancy, space your children, or prepare for the next one, planning is easier with accurate information and a doctor who listens to your priorities.",
    offers: [
      "Contraception counselling across all methods",
      "Pre-pregnancy check-ups",
      "Advice on spacing between pregnancies",
      "Family planning after childbirth",
    ],
    whenToVisit: [
      "Before starting or changing a contraceptive method",
      "When you are thinking about a pregnancy in the coming months",
      "After a delivery, to plan what comes next",
    ],
    expect: [
      "A confidential discussion with no judgement",
      "Methods compared in terms of how they fit your life",
      "Guidance on what to do if a method does not suit you",
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export type Condition = { title: string; text: string; icon: LucideIcon };

export const conditionGroups: { heading: string; blurb: string; items: Condition[] }[] = [
  {
    heading: "Pregnancy and loss",
    blurb: "Support through pregnancy, including when things do not go as planned.",
    items: [
      {
        title: "Pregnancy Care",
        text: "Support through routine and higher-risk pregnancies.",
        icon: Baby,
      },
      {
        title: "Miscarriage Care",
        text: "Sensitive support, answers, and follow-up care.",
        icon: HeartHandshake,
      },
      {
        title: "Family Planning",
        text: "Thoughtful advice on contraception and planning.",
        icon: Users,
      },
    ],
  },
  {
    heading: "Periods and gynaecological conditions",
    blurb: "Changes in your cycle or pelvic health are worth a conversation.",
    items: [
      {
        title: "Menstrual Irregularity",
        text: "Guidance for changes in periods and cycles.",
        icon: CalendarClock,
      },
      {
        title: "Fibroid Uterus",
        text: "Clear assessment and a care plan shaped around you.",
        icon: CircleDot,
      },
      {
        title: "Vaginal Discharge",
        text: "Careful evaluation for comfort and peace of mind.",
        icon: Droplets,
      },
    ],
  },
  {
    heading: "Infections and sexual health",
    blurb: "A private, respectful setting for questions that can feel hard to ask.",
    items: [
      {
        title: "Urine Infection",
        text: "Assessment and treatment for urinary symptoms.",
        icon: TestTube,
      },
      {
        title: "STDs",
        text: "Private, respectful testing and treatment guidance.",
        icon: ShieldAlert,
      },
      { title: "Sexual Health", text: "A confidential space for questions and care.", icon: Heart },
      {
        title: "Vaginismus",
        text: "Compassionate, unhurried support and options.",
        icon: HandHeart,
      },
    ],
  },
];

export const journey: { title: string; summary: string; icon: LucideIcon; points: string[] }[] = [
  {
    title: "Adolescence",
    summary: "A reassuring start, with guidance at your own pace.",
    icon: UserRound,
    points: ["First periods and menstrual guidance", "Health and hygiene", "PCOS awareness"],
  },
  {
    title: "Planning a family",
    summary: "Supportive advice for the family you hope to build.",
    icon: HeartHandshake,
    points: [
      "Pre-pregnancy check-up",
      "Contraception options",
      "Fertility evaluation and IVF guidance",
    ],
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
    points: [
      "Normal, caesarean, or assisted delivery",
      "Clear preparation",
      "Respectful birth support",
    ],
  },
  {
    title: "Postnatal care",
    summary: "Space to recover, adjust, and ask questions.",
    icon: HeartPulse,
    points: ["Recovery follow-up", "Feeding support", "Family planning after birth"],
  },
  {
    title: "Perimenopause & menopause",
    summary: "Thoughtful care for a new stage of life.",
    icon: Bone,
    points: ["Symptom relief and counselling", "HRT discussions", "Bone and heart health"],
  },
];

export const faqs = [
  {
    question: "When should I visit a gynaecologist?",
    answer:
      "You can book a visit for routine check-ups or whenever a change, concern, or question is on your mind. Many women start in their late teens or when they become sexually active, and then continue with regular check-ups.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Send a message on WhatsApp or call the clinic during working hours. Tell us what you need and we will confirm a day and time with you. There is no form to fill in.",
  },
  {
    question: "What happens at my first pregnancy visit?",
    answer:
      "Your doctor will listen to your questions, review your health history, and arrange the tests and scans you need. You will also leave with a clear idea of when your next visits are due.",
  },
  {
    question: "Is normal delivery safe for everyone?",
    answer:
      "The safest birth plan depends on your health and your baby's. Your doctor will discuss the options with you as your pregnancy progresses and will recommend a caesarean when it is the safer choice.",
  },
  {
    question: "Can I discuss fertility or IVF options?",
    answer:
      "Yes. An appointment can cover fertility evaluation, possible treatment choices, and what to expect next. Couples are welcome to come together.",
  },
  {
    question: "Are my visits confidential?",
    answer:
      "Yes. Your health information is private, and you can raise any topic, including sexual health, without judgement.",
  },
  {
    question: "What should I bring to my first visit?",
    answer:
      "Bring any previous reports and scans, a list of medicines you take, the date of your last period, and any questions you have written down.",
  },
  {
    question: "What if I have an emergency?",
    answer:
      "If you have heavy bleeding, severe pain, reduced baby movements, or feel seriously unwell, go to your nearest hospital or call 112 straight away. Do not wait for an appointment.",
  },
];

export const testimonials = [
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

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/conditions", label: "Conditions" },
  { to: "/patient-guide", label: "Patient Guide" },
  { to: "/contact", label: "Contact" },
] as const;
