<script setup>
import { computed, onMounted, ref } from 'vue'
import { guia } from '@/config/guia'
import { aoAparecer, animarNumero } from '@/lib/animacao'
import { formatarData, notaValida } from '@/lib/utils'
import FormComentario from '@/components/FormComentario.vue'

const comentarios = guia.comentarios

const mediaReal = comentarios.length
  ? comentarios.reduce((total, comentario) => total + notaValida(comentario.nota), 0) / comentarios.length
  : 0

// A média começa em zero e conta até o valor real quando a seção aparece.
const mediaExibida = ref(0)
const referenciaMedia = ref(null)
const mediaFormatada = computed(() => mediaExibida.value.toFixed(1).replace('.', ','))

function estrelas(nota) {
  const cheias = notaValida(nota)
  return '★'.repeat(cheias) + '☆'.repeat(5 - cheias)
}

onMounted(() => {
  if (!referenciaMedia.value) return

  aoAparecer(referenciaMedia.value, () => {
    animarNumero({ para: mediaReal, aoAtualizar: (valor) => (mediaExibida.value = valor) })
  })
})
</script>

<template>
  <section id="depoimentos" class="bg-amarelo py-20 text-azul-tinta md:py-28">
    <div class="mx-auto max-w-6xl px-5">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div class="max-w-2xl">
          <p v-reveal="0" class="eyebrow">Prova social</p>
          <h2 v-reveal="100" class="titulo-secao">O que dizem os visitantes</h2>
        </div>
        <p v-if="comentarios.length" ref="referenciaMedia" class="flex items-baseline gap-2 font-semibold">
          <span class="font-display text-6xl leading-none tabular-nums">{{ mediaFormatada }}</span>
          <span>de 5 · {{ comentarios.length }} avaliações</span>
        </p>
      </div>

      <ul v-if="comentarios.length" class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="(comentario, indice) in comentarios"
          :key="indice"
          v-reveal="indice * 120"
          class="flex flex-col border-t-8 border-verde bg-white p-6 transition-transform duration-300 motion-safe:hover:-translate-y-1"
        >
          <p class="text-lg tracking-wider text-verde" :aria-label="`Nota ${notaValida(comentario.nota)} de 5`">
            <span aria-hidden="true">{{ estrelas(comentario.nota) }}</span>
          </p>
          <blockquote class="mt-3 flex-1 text-base leading-relaxed font-medium text-azul-tinta/90">
            “{{ comentario.mensagem }}”
          </blockquote>
          <footer class="mt-5 text-sm">
            <span class="font-bold">{{ comentario.autor }}</span>
            <span v-if="comentario.data" class="text-azul-tinta/60"> · {{ formatarData(comentario.data) }}</span>
          </footer>
        </li>
      </ul>

      <FormComentario class="mt-14" />
    </div>
  </section>
</template>
