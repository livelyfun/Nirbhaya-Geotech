import { cacheLife, cacheTag } from "next/cache";
import { getSiteSettings } from "@/lib/cms/repository";

const FALLBACK_WHATSAPP_PHONE = "+977-9852667899";
const DEFAULT_MESSAGE =
  "Hello Nirbhaya Geotech, I would like to discuss a project or site consultation in Jhapa.";

function toWhatsAppDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 10 && digits.startsWith("9")) {
    return `977${digits}`;
  }
  return digits;
}

export async function WhatsAppFloat() {
  "use cache";
  cacheLife("days");
  cacheTag("site");

  const settings = await getSiteSettings();
  const digits = toWhatsAppDigits(
    settings.contact.phonePrimary || FALLBACK_WHATSAPP_PHONE
  );

  if (!digits) {
    return null;
  }

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Nirbhaya Geotech on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1EB858] text-white px-3.5 py-3 sm:px-4 sm:py-3 shadow-lg border border-[#1DA851] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.12c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.08.12.08.7-.16 1.38Z" />
      </svg>
      <span className="hidden sm:inline text-xs font-semibold uppercase tracking-[0.08em]">
        WhatsApp
      </span>
    </a>
  );
}
