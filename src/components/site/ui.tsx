import { Link } from "@tanstack/react-router";
import { ChevronRight, MessageCircle, Phone } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { clinicConfig, defaultBookingMessage, phoneHref, whatsappLink } from "@/config";

const btn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 text-[0.95rem] font-semibold transition-colors";

export function WhatsAppButton({
  message = defaultBookingMessage,
  children = "Book on WhatsApp",
  className = "",
  variant = "solid",
}: {
  message?: string;
  children?: ReactNode;
  className?: string;
  variant?: "solid" | "outline" | "light";
}) {
  const styles = {
    solid: "bg-wa text-white hover:bg-wa-hover",
    outline: "border border-wa/40 text-wa hover:bg-wa/10",
    light: "bg-white text-wa hover:bg-white/90",
  }[variant];
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer noopener"
      className={`${btn} ${styles} ${className}`}
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}

export function CallButton({
  children = "Call the clinic",
  className = "",
  variant = "outline",
}: {
  children?: ReactNode;
  className?: string;
  variant?: "outline" | "light";
}) {
  const styles =
    variant === "outline"
      ? "border border-primary/30 text-primary hover:bg-accent"
      : "border border-white/40 text-white hover:bg-white/10";
  return (
    <a href={phoneHref} className={`${btn} ${styles} ${className}`}>
      <Phone className="size-5" aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}

/** Service photo. Files live in /public/images/services/<slug>.jpg */
export function ServiceImage({
  slug,
  title,
  className = "",
}: {
  slug: string;
  title: string;
  className?: string;
}) {
  return (
    <img
      src={`/images/services/${slug}.jpg`}
      alt={title}
      width={1200}
      height={800}
      loading="lazy"
      decoding="async"
      className={`aspect-[3/2] w-full bg-mist object-cover ${className}`}
    />
  );
}

export function PageHero({
  title,
  description,
  crumbs = [],
}: {
  title: string;
  description?: string;
  crumbs?: { label: string; to?: string }[];
}) {
  return (
    <section className="border-b border-line bg-mist">
      <div className="container-x py-10 md:py-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground"
        >
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="size-4" aria-hidden="true" />
              {c.to ? (
                <Link to={c.to} className="hover:text-primary">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-foreground">
                  {c.label}
                </span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="max-w-3xl text-4xl font-medium leading-[1.1] md:text-5xl">{title}</h1>
        {description ? (
          <p className="mt-4 max-w-[62ch] text-lg text-muted-foreground">{description}</p>
        ) : null}
      </div>
    </section>
  );
}

export function Section({
  children,
  tone = "plain",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: "plain" | "tint" | "dark";
  className?: string;
  id?: string;
}) {
  const bg = {
    plain: "bg-background",
    tint: "bg-mist",
    dark: "bg-primary text-primary-foreground",
  }[tone];
  return (
    <section id={id} className={`${bg} py-14 md:py-20 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionTitle({
  title,
  description,
  light = false,
  className = "",
}: {
  title: string;
  description?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-9 max-w-2xl ${className}`}>
      <h2
        className={`text-3xl font-medium leading-tight md:text-4xl ${light ? "!text-white" : ""}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-3 text-lg ${light ? "text-white/80" : "text-muted-foreground"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Doctor portrait slot, read from /public/images/doctor.jpg (currently a demo image; replace with
 * the real photo). A neutral placeholder is shown if the file is missing.
 */
export function DoctorPhoto({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setMissing(true);
  }, []);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-accent to-mist ${className}`}
    >
      {missing ? null : (
        <img
          ref={ref}
          src="/images/doctor.jpg"
          alt={`${clinicConfig.doctorName}, ${clinicConfig.specialty}`}
          className="absolute inset-0 size-full object-cover object-[50%_20%]"
          onError={() => setMissing(true)}
        />
      )}
      {missing ? (
        <div className="absolute inset-0 grid place-items-end justify-items-center">
          <svg
            viewBox="0 0 240 300"
            className="h-[78%] w-auto"
            role="img"
            aria-label="Doctor photo placeholder"
          >
            <circle cx="120" cy="104" r="48" fill="#9cc2c1" />
            <path d="M16 300c0-72 46-112 104-112s104 40 104 112z" fill="#c4dddc" />
          </svg>
          <p className="absolute left-4 top-4 rounded-md bg-white/85 px-2.5 py-1 text-xs font-medium text-muted-foreground">
            Doctor’s photo goes here
          </p>
        </div>
      ) : null}
    </div>
  );
}
