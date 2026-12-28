import { MessageCircle } from 'lucide-react';
import styles from './WhatsAppLink.module.css';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../utils/whatsapp';

export default function WhatsAppLink({ serviceName, className = '', compact = false }) {
  const href = buildWhatsAppUrl(`Olá! Gostaria de saber mais sobre ${serviceName}.`);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.link} ${compact ? styles.compact : ''} ${className}`.trim()}
      aria-label={`Tirar dúvidas sobre ${serviceName} pelo WhatsApp`}
      title={WHATSAPP_NUMBER ? `Falar sobre ${serviceName} pelo WhatsApp` : 'WhatsApp não configurado'}
      aria-disabled={!href}
      onClick={(event) => {
        if (!href) event.preventDefault();
      }}
    >
      <MessageCircle size={compact ? 18 : 20} />
      {!compact && <span>WhatsApp</span>}
    </a>
  );
}
