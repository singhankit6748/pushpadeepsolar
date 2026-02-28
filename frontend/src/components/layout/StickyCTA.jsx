import { Phone, MessageCircle } from "lucide-react";

const PHONE = "8055549339";
const WHATSAPP_MESSAGE = "Hello, I am interested in solar panel installation. Please provide more information.";

export default function StickyCTA() {
  const whatsappUrl = `https://wa.me/91${PHONE}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <div className="sticky-cta-container" data-testid="sticky-cta">
      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-cta-btn whatsapp-btn animate-bounce-subtle"
        data-testid="whatsapp-btn"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Call Button */}
      <a
        href={`tel:${PHONE}`}
        className="sticky-cta-btn call-btn"
        data-testid="call-btn"
        aria-label="Call Now"
        title="Call Now"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
