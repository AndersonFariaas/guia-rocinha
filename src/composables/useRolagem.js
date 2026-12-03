import { onMounted, onUnmounted, ref } from 'vue'

// Variação mínima de posição (px) para considerar que a página mudou de direção.
const LIMIAR_DE_DIRECAO_PX = 6

/**
 * Acompanha a rolagem: posição, direção ('cima' ou 'baixo') e progresso de 0 a 1.
 * Agenda a leitura com requestAnimationFrame para não recalcular a cada evento de scroll.
 */
export function useRolagem() {
  const posicao = ref(0)
  const direcao = ref('cima')
  const progresso = ref(0)

  let posicaoAnterior = 0
  let medicaoAgendada = false

  function medir() {
    medicaoAgendada = false
    const atual = window.scrollY

    if (Math.abs(atual - posicaoAnterior) > LIMIAR_DE_DIRECAO_PX) {
      direcao.value = atual > posicaoAnterior ? 'baixo' : 'cima'
      posicaoAnterior = atual
    }

    const alturaRolavel = document.documentElement.scrollHeight - window.innerHeight
    posicao.value = atual
    progresso.value = alturaRolavel > 0 ? atual / alturaRolavel : 0
  }

  function aoRolar() {
    if (medicaoAgendada) return
    medicaoAgendada = true
    requestAnimationFrame(medir)
  }

  onMounted(() => {
    medir()
    window.addEventListener('scroll', aoRolar, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', aoRolar)
  })

  return { posicao, direcao, progresso }
}
