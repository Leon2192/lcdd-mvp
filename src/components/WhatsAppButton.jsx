import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <a className="whatsapp-float" href="https://wa.me/5490000000000" target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp">
      <MessageCircle size={22} />
    </a>
  );
}
