import { guia } from '@/config/guia'

/** Link de WhatsApp com mensagem pronta. */
export function linkWhatsapp(mensagem = guia.whatsapp.mensagem) {
  return `https://wa.me/${guia.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`
}

/** Mantém a nota inteira entre 0 e 5. Valores inválidos viram 0. */
export function notaValida(nota) {
  const inteira = Math.round(Number(nota))
  return Number.isFinite(inteira) ? Math.min(5, Math.max(0, inteira)) : 0
}

/**
 * Aceita "AAAA-MM-DD" (lido ao meio-dia, para não mudar de dia por fuso) ou uma data completa.
 * Data inválida volta como texto original, sem quebrar a renderização.
 */
export function formatarData(data) {
  const valor = /^\d{4}-\d{2}-\d{2}$/.test(data) ? `${data}T12:00:00` : data
  const instante = new Date(valor)
  if (Number.isNaN(instante.getTime())) return String(data)

  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(instante)
}
