// Where the landing page sends people. There is no form any more:
// when a session is booked they register on Zoom, and between sessions
// they message GELD on WhatsApp for the next date.
export const WHATSAPP_NUMBER = "919920843829";
export const WHATSAPP_TEXT =
  "Hi GELD, I saw your webinar page. Please send me the date and joining link for the next free live session.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
