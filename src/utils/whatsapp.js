export const WHATSAPP_NUMBER = String(
  import.meta.env.VITE_WHATSAPP_NUMBER ?? '',
).replace(/\D/g, '');

export function buildWhatsAppUrl(message) {
  if (!WHATSAPP_NUMBER) return undefined;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
