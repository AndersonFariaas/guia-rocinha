<script setup>
import { computed, ref, watch } from 'vue'
import { linkWhatsapp } from '@/lib/utils'

const props = defineProps({
  servico: { type: Object, default: null },
})
const emit = defineEmits(['fechar'])

// <dialog> nativo cuida do foco, da tecla Esc e do fundo travado.
const dialogo = ref(null)

watch(
  () => props.servico,
  (servico) => {
    const elemento = dialogo.value
    if (!elemento) return

    if (servico && !elemento.open) elemento.showModal()
    if (!servico && elemento.open) elemento.close()
  },
  // 'post': o conteúdo já existe no DOM quando o showModal() foca o primeiro botão.
  { flush: 'post' },
)

const linkReserva = computed(() =>
  props.servico ? linkWhatsapp(`Olá! Quero reservar o passeio "${props.servico.titulo}".`) : '',
)

// Clique no fundo escuro: o alvo é o próprio <dialog>, não o conteúdo.
function fecharAoClicarNoFundo(evento) {
  if (evento.target === dialogo.value) dialogo.value.close()
}
</script>

<template>
  <dialog
    ref="dialogo"
    aria-labelledby="titulo-servico"
    class="m-auto max-h-[90dvh] w-[min(92vw,46rem)] overflow-y-auto bg-white p-0 text-azul-tinta backdrop:bg-azul-tinta/80"
    @close="emit('fechar')"
    @click="fecharAoClicarNoFundo"
  >
    <article v-if="servico" class="relative">
      <form method="dialog" class="absolute top-3 right-3 z-10">
        <button
          type="submit"
          aria-label="Fechar detalhes"
          class="flex min-h-11 min-w-11 items-center justify-center bg-azul-tinta text-white transition-colors duration-300 hover:bg-amarelo hover:text-azul-tinta"
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </form>

      <div class="relative aspect-[16/9] overflow-hidden bg-azul">
        <img
          v-if="servico.foto"
          :src="servico.foto"
          :alt="servico.titulo"
          decoding="async"
          class="h-full w-full object-cover"
        />
        <div
          v-else
          aria-hidden="true"
          class="flex h-full w-full items-center justify-center bg-linear-to-br from-verde to-azul"
        >
          <span class="font-display text-6xl tracking-wide text-amarelo/90 uppercase">{{ servico.categoria }}</span>
        </div>
      </div>

      <div class="p-6 md:p-10">
        <p class="eyebrow">{{ servico.categoria }} · {{ servico.selo }}</p>
        <h3 id="titulo-servico" class="mt-2 font-display text-4xl leading-[0.95] uppercase md:text-5xl">
          {{ servico.titulo }}
        </h3>

        <dl class="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          <div class="bg-papel p-4">
            <dt class="text-xs font-bold tracking-wider text-azul-tinta/60 uppercase">Duração</dt>
            <dd class="mt-1 font-semibold">{{ servico.duracao }}</dd>
          </div>
          <div class="bg-papel p-4">
            <dt class="text-xs font-bold tracking-wider text-azul-tinta/60 uppercase">Dificuldade</dt>
            <dd class="mt-1 font-semibold">{{ servico.dificuldade }}</dd>
          </div>
          <div class="col-span-2 bg-amarelo p-4 sm:col-span-1">
            <dt class="text-xs font-bold tracking-wider text-azul-tinta/70 uppercase">Valor</dt>
            <dd class="mt-1 font-display text-2xl leading-tight">{{ servico.preco }}</dd>
          </div>
        </dl>

        <p class="mt-6 text-lg leading-relaxed font-medium text-azul-tinta/90">{{ servico.descricao }}</p>

        <dl v-if="servico.horarios || servico.pontoEncontro" class="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div v-if="servico.horarios" class="bg-papel p-4">
            <dt class="text-xs font-bold tracking-wider text-azul-tinta/60 uppercase">Horários</dt>
            <dd class="mt-1 font-semibold">{{ servico.horarios }}</dd>
          </div>
          <div v-if="servico.pontoEncontro" class="bg-papel p-4">
            <dt class="text-xs font-bold tracking-wider text-azul-tinta/60 uppercase">Ponto de encontro</dt>
            <dd class="mt-1 font-semibold">{{ servico.pontoEncontro }}</dd>
          </div>
        </dl>

        <section class="mt-8" aria-labelledby="trajeto-servico">
          <h4 id="trajeto-servico" class="font-display text-2xl uppercase">Trajeto</h4>
          <ol class="mt-3 flex flex-col gap-3">
            <li v-for="(passo, indice) in servico.trajeto" :key="indice" class="flex gap-4">
              <span class="flex size-8 shrink-0 items-center justify-center bg-verde font-display text-white" aria-hidden="true">
                {{ indice + 1 }}
              </span>
              <span class="pt-1 font-medium">{{ passo }}</span>
            </li>
          </ol>
        </section>

        <section class="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <h4 class="font-display text-2xl uppercase">Incluso</h4>
            <ul class="mt-3 flex flex-col gap-2">
              <li v-for="item in servico.inclui" :key="item" class="flex gap-2 font-medium">
                <span aria-hidden="true" class="font-bold text-verde-escuro">✓</span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
          <div v-if="servico.naoInclui?.length">
            <h4 class="font-display text-2xl uppercase">Não incluso</h4>
            <ul class="mt-3 flex flex-col gap-2">
              <li v-for="item in servico.naoInclui" :key="item" class="flex gap-2 font-medium">
                <span aria-hidden="true" class="font-bold text-azul-tinta/60">✕</span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
          <div v-if="servico.recomendacoes?.length">
            <h4 class="font-display text-2xl uppercase">Leve</h4>
            <ul class="mt-3 flex flex-col gap-2">
              <li v-for="item in servico.recomendacoes" :key="item" class="flex gap-2 font-medium">
                <span aria-hidden="true" class="font-bold text-verde-escuro">•</span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </section>

        <section v-if="servico.fotos?.length" class="mt-8" aria-label="Fotos do passeio">
          <ul class="grid grid-cols-2 gap-3">
            <li v-for="foto in servico.fotos" :key="foto.src" class="aspect-[4/3] overflow-hidden bg-papel">
              <img :src="foto.src" :alt="foto.alt ?? servico.titulo" loading="lazy" decoding="async" class="h-full w-full object-cover" />
            </li>
          </ul>
        </section>
        <p v-else class="mt-8 text-sm font-semibold text-azul-tinta/70">Fotos deste passeio em breve.</p>

        <div class="mt-10 flex flex-col gap-4 border-t border-azul-tinta/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-sm font-semibold text-azul-tinta/70">Confirme datas e disponibilidade pelo WhatsApp.</p>
          <a :href="linkReserva" target="_blank" rel="noopener" class="btn-cta">Reservar pelo WhatsApp</a>
        </div>
      </div>
    </article>
  </dialog>
</template>
