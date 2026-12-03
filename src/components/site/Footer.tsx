import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import { clinicConfig, phoneHref, whatsappLink } from "@/config";
import { navLinks, services } from "@/data/site";
import { BrandMark } from "./Header";

export function Footer() {
  const social = [
    { icon: Instagram, label: "Instagram", href: clinicConfig.socialLinks.instagram },
    { icon: Facebook, label: "Facebook", href: clinicConfig.socialLinks.facebook },
    { icon: Youtube, label: "YouTube", href: clinicConfig.socialLinks.youtube },
  ];
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Link to="/" aria-label="Home">
            <BrandMark light />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            Women’s health care, with you at every stage of life.
          </p>
        </div>
        <nav aria-label="Footer pages">
          <p className="mb-3 font-semibold text-white">Pages</p>
          <ul className="space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer services">
          <p className="mb-3 font-semibold text-white">Services</p>
          <ul className="space-y-2 text-sm">
            {services.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services" className="font-medium text-white">
                All services
              </Link>
            </li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-3 font-semibold text-white">Contact</p>
          <ul className="space-y-3">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {clinicConfig.address}
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <a href={phoneHref} className="hover:text-white">
                {clinicConfig.phone}
              </a>
            </li>
            <li className="flex gap-2">
              <MessageCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-white"
              >
                Chat on WhatsApp
              </a>
            </li>
          </ul>
          <p className="mt-3 text-white/70">{clinicConfig.hours}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-4 py-5 text-xs text-white/65 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl">
            This website offers general information and does not replace a medical consultation. In
            an emergency, go to your nearest hospital or call 112.
          </p>
          <div className="flex items-center gap-4">
            <p>
              © {new Date().getFullYear()} {clinicConfig.doctorName}
            </p>
            <div className="flex gap-2">
              {social.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-lg bg-white/10 hover:bg-white/20"
                >
                  <Icon className="size-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
