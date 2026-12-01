import { siteConfig } from "@/config/siteConfig";
import { MessageCircle } from "lucide-react";
export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${siteConfig.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا على واتساب (يفتح في نافذة جديدة)"
      className="fixed inset-e-4 bottom-4 z-40 inline-flex min-h-12 items-center rounded-full bg-success px-5 font-bold text-surface shadow-card-hover hover:opacity-90"
    >
      <MessageCircle aria-hidden="true" size={20} className="me-2" />
      واتساب
    </a>
  );
}
