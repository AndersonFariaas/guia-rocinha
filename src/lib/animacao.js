const CONSULTA_MOVIMENTO_REDUZIDO = '(prefers-reduced-motion: reduce)'
const DURACAO_CONTAGEM_MS = 1400

/** Respeita a preferência do sistema por menos movimento (acessibilidade). */
export function prefereMovimentoReduzido() {
  return window.matchMedia(CONSULTA_MOVIMENTO_REDUZIDO).matches
}

/** Chama `onVisivel` uma única vez, quando o elemento aparece na tela. */
export function aoAparecer(elemento, onVisivel) {
  const observador = new IntersectionObserver(
    ([entrada]) => {
      if (!entrada.isIntersecting) return
      observador.disconnect()
      onVisivel()
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  )
  observador.observe(elemento)
}

/** Conta de `de` até `para` com desaceleração suave. Sem movimento reduzido, vai direto ao valor final. */
export function animarNumero({ de = 0, para, aoAtualizar }) {
  if (prefereMovimentoReduzido()) {
    aoAtualizar(para)
    return
  }

  const inicio = performance.now()

  function passo(agora) {
    const progresso = Math.min((agora - inicio) / DURACAO_CONTAGEM_MS, 1)
    const suavizado = 1 - (1 - progresso) ** 3
    aoAtualizar(de + (para - de) * suavizado)

    if (progresso < 1) requestAnimationFrame(passo)
  }

  requestAnimationFrame(passo)
}
