export const WHATSAPP_NUMBER = '27714664935'
export const GENERAL_WHATSAPP_MESSAGE = 'Hi SihleB, I’d like to enquire about your website services.'

export function createWhatsAppUrl(message = GENERAL_WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
