import { guia } from '@/config/guia'

/** Link de WhatsApp com mensagem pronta. */
export function linkWhatsapp(mensagem = guia.whatsapp.mensagem) {
  return `https://wa.me/${guia.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`
}

/** Aceita "AAAA-MM-DD" (lido ao meio-dia, para não mudar de dia por fuso) ou uma data completa. */
export function formatarData(data) {
  const valor = /^\d{4}-\d{2}-\d{2}$/.test(data) ? `${data}T12:00:00` : data
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(
    new Date(valor),
  )
}
