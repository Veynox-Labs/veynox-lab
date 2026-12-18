const WHATSAPP_NUMBER = "94772253533";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const START_PROJECT_URL = whatsappLink(
  "Hi Veynox Labs, I'd like to start a project.",
);

export const BOOK_CONSULTATION_URL = whatsappLink(
  "Hi Veynox Labs, I'd like to book a consultation.",
);
