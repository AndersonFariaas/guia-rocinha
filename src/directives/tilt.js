import { prefereMovimentoReduzido } from '@/lib/animacao'

const INCLINACAO_MAXIMA_GRAUS = 7
const CONSULTA_PONTEIRO_PRECISO = '(hover: hover) and (pointer: fine)'

// Guarda os ouvintes de cada elemento, para removê-los ao desmontar.
const ouvintes = new WeakMap()

/** Só inclina com mouse ou trackpad e com movimento permitido pelo sistema. */
function podeInclinar() {
  return window.matchMedia(CONSULTA_PONTEIRO_PRECISO).matches && !prefereMovimentoReduzido()
}

function definirVariaveis(elemento, variaveis) {
  for (const [nome, valor] of Object.entries(variaveis)) {
    elemento.style.setProperty(nome, valor)
  }
}

function posicaoNoElemento(elemento, evento) {
  const caixa = elemento.getBoundingClientRect()
  return {
    x: (evento.clientX - caixa.left) / caixa.width,
    y: (evento.clientY - caixa.top) / caixa.height,
  }
}

/**
 * Efeito 3D de inclinação que segue o ponteiro, com um brilho sobre o elemento.
 * Uso: <article v-tilt> — o elemento precisa ter conteúdo; o CSS da classe .tilt faz o resto.
 */
export const vTilt = {
  mounted(elemento) {
    if (!podeInclinar()) return

    elemento.classList.add('tilt')
    let quadro = null

    const aoMover = (evento) => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => {
        const { x, y } = posicaoNoElemento(elemento, evento)
        const graus = INCLINACAO_MAXIMA_GRAUS * 2

        definirVariaveis(elemento, {
          '--ry': `${(x - 0.5) * graus}deg`,
          '--rx': `${(0.5 - y) * graus}deg`,
          '--gx': `${x * 100}%`,
          '--gy': `${y * 100}%`,
        })
      })
    }

    const aoEntrar = () => definirVariaveis(elemento, { '--brilho': '1' })

    const aoSair = () => {
      cancelAnimationFrame(quadro)
      definirVariaveis(elemento, { '--rx': '0deg', '--ry': '0deg', '--brilho': '0' })
    }

    elemento.addEventListener('pointermove', aoMover)
    elemento.addEventListener('pointerenter', aoEntrar)
    elemento.addEventListener('pointerleave', aoSair)
    ouvintes.set(elemento, { aoMover, aoEntrar, aoSair })
  },

  unmounted(elemento) {
    const handlers = ouvintes.get(elemento)
    if (!handlers) return

    elemento.removeEventListener('pointermove', handlers.aoMover)
    elemento.removeEventListener('pointerenter', handlers.aoEntrar)
    elemento.removeEventListener('pointerleave', handlers.aoSair)
    ouvintes.delete(elemento)
  },
}
