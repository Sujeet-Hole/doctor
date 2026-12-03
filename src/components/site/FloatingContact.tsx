import { MessageCircle, Phone } from "lucide-react";
import { defaultBookingMessage, phoneHref, whatsappLink } from "@/config";

export function FloatingContact() {
  return (
    <>
      {/* Desktop: floating WhatsApp button */}
      <a
        href={whatsappLink(defaultBookingMessage)}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-wa px-5 py-3.5 font-semibold text-white shadow-lg shadow-black/20 transition-colors hover:bg-wa-hover md:flex"
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        WhatsApp
      </a>
      {/* Mobile: bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-background/95 p-2.5 backdrop-blur md:hidden">
        <a
          href={phoneHref}
          className="flex min-h-12 items-center justify-center gap-2 rounded-lg border border-primary/30 font-semibold text-primary"
        >
          <Phone className="size-5" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsappLink(defaultBookingMessage)}
          target="_blank"
          rel="noreferrer noopener"
          className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-wa font-semibold text-white"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
