<script setup>
import { computed, ref } from 'vue'
import { guia } from '@/config/guia'
import { linkWhatsapp } from '@/lib/utils'
import { useRolagem } from '@/composables/useRolagem'

const links = [
  { href: '#passeios', rotulo: 'Passeios' },
  { href: '#sobre', rotulo: 'Sobre' },
  { href: '#lugares', rotulo: 'Lugares' },
  { href: '#mapa', rotulo: 'Mapa' },
  { href: '#depoimentos', rotulo: 'Depoimentos' },
  { href: '#contato', rotulo: 'Contato' },
]

// Distância mínima rolada antes de o header poder sumir.
const DISTANCIA_PARA_ESCONDER_PX = 160
const DISTANCIA_PARA_SOMBRA_PX = 8

const menuAberto = ref(false)
const { posicao, direcao, progresso } = useRolagem()

// Some ao descer a página e volta ao subir. Nunca some com o menu mobile aberto.
const escondido = computed(
  () => !menuAberto.value && direcao.value === 'baixo' && posicao.value > DISTANCIA_PARA_ESCONDER_PX,
)
const comSombra = computed(() => posicao.value > DISTANCIA_PARA_SOMBRA_PX)

function fecharMenu() {
  menuAberto.value = false
}
</script>

<template>
  <header
    class="sticky top-0 z-40 bg-azul-tinta text-white transition-[translate,box-shadow] duration-500 ease-[--ease-visor]"
    :class="[escondido ? '-translate-y-full' : 'translate-y-0', comSombra ? 'shadow-[0_8px_30px_rgba(0,0,0,0.25)]' : '']"
  >
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
      <a href="#inicio" class="font-display text-2xl tracking-wide uppercase" @click="fecharMenu">
        {{ guia.nome }}
      </a>

      <nav aria-label="Principal" class="hidden md:block">
        <ul class="flex items-center gap-7 text-sm font-bold tracking-wider uppercase">
          <li v-for="link in links" :key="link.href">
            <a
              :href="link.href"
              class="relative py-3 transition-colors duration-300 hover:text-amarelo after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-amarelo after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100"
            >
              {{ link.rotulo }}
            </a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <a :href="linkWhatsapp()" target="_blank" rel="noopener" class="btn-cta hidden px-4 py-2 text-base sm:inline-flex">
          WhatsApp
        </a>
        <button
          type="button"
          class="inline-flex min-h-11 min-w-11 items-center justify-center md:hidden"
          :aria-expanded="menuAberto"
          aria-controls="menu-mobile"
          @click="menuAberto = !menuAberto"
        >
          <span class="sr-only">{{ menuAberto ? 'Fechar menu' : 'Abrir menu' }}</span>
          <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <path v-if="!menuAberto" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <nav
      v-show="menuAberto"
      id="menu-mobile"
      aria-label="Principal mobile"
      class="border-t border-white/10 bg-azul-tinta px-5 pb-4 md:hidden"
    >
      <ul class="flex flex-col">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href" class="flex min-h-11 items-center font-display text-2xl tracking-wide uppercase" @click="fecharMenu">
            {{ link.rotulo }}
          </a>
        </li>
      </ul>
    </nav>

    <!-- Barra de progresso da leitura da página -->
    <div
      aria-hidden="true"
      class="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-amarelo"
      :style="{ transform: `scaleX(${progresso})` }"
    />
  </header>
</template>
