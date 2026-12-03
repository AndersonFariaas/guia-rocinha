import { aoAparecer, prefereMovimentoReduzido } from '@/lib/animacao'

/**
 * Revela o elemento quando ele entra na tela.
 * Uso: <div v-reveal="200"> — o valor é o atraso, em milissegundos, para criar escalonamento.
 */
export const vReveal = {
  mounted(elemento, { value = 0 }) {
    elemento.style.setProperty('--reveal-delay', `${value}ms`)
    elemento.classList.add('reveal')

    if (prefereMovimentoReduzido()) {
      elemento.classList.add('is-visible')
      return
    }

    aoAparecer(elemento, () => elemento.classList.add('is-visible'))
  },
}
