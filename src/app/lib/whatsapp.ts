import type { ContactIntentConfig } from "./contactContext";

// GELD's WhatsApp number (confirmed by Aastha, 16 Dec 2026).
// The website's forms and the webinar landing page send people here
// instead of emailing the details.
export const GELD_WHATSAPP_NUMBER = "919920843829";

export function whatsappUrl(text?: string): string {
  const base = `https://wa.me/${GELD_WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const GENERIC_WHATSAPP_TEXT = "Hi GELD, I'd like to talk to your team.";

// The message a contact form fills in for the visitor to send on WhatsApp.
export function contactWhatsAppText(
  context: ContactIntentConfig,
  details: { name: string; email: string; phone: string; message: string }
): string {
  return [
    `Hi GELD, I'm ${details.name}. I filled the ${context.formBadge} form on your website.`,
    "",
    details.message,
    "",
    `Email: ${details.email}`,
    `Phone: ${details.phone}`,
  ].join("\n");
}

// The form hands the filled-in WhatsApp link to the thank-you page, which opens it.
const PENDING_KEY = "geld-contact-whatsapp";
const OPENED_KEY = "geld-contact-whatsapp-opened";

export function savePendingWhatsApp(url: string): void {
  try {
    window.sessionStorage.setItem(PENDING_KEY, url);
    window.sessionStorage.removeItem(OPENED_KEY);
  } catch {
    // Private browsing can block storage; the thank-you page then shows a plain WhatsApp button.
  }
}

export function readPendingWhatsApp(): { url: string | null; opened: boolean } {
  try {
    return {
      url: window.sessionStorage.getItem(PENDING_KEY),
      opened: window.sessionStorage.getItem(OPENED_KEY) === "1",
    };
  } catch {
    return { url: null, opened: false };
  }
}

export function markWhatsAppOpened(): void {
  try {
    window.sessionStorage.setItem(OPENED_KEY, "1");
  } catch {
    // ignore
  }
}
