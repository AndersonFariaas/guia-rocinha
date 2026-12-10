<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { aoAparecer, animarNumero } from '@/lib/animacao'
import { formatarData, notaValida } from '@/lib/utils'
import { listarComentarios } from '@/services/comentarios'
import FormComentario from '@/components/FormComentario.vue'

const secao = ref(null)
const comentarios = ref([])
const carregando = ref(true)
const indisponivel = ref(false)
const visivel = ref(false)

const mediaReal = computed(() => {
  if (!comentarios.value.length) return 0
  const soma = comentarios.value.reduce((total, comentario) => total + notaValida(comentario.nota), 0)
  return soma / comentarios.value.length
})

// A média começa em zero e conta até o valor real quando a seção aparece e os dados chegam.
const mediaExibida = ref(0)
const mediaFormatada = computed(() => mediaExibida.value.toFixed(1).replace('.', ','))

watch([visivel, carregando], ([estaVisivel, estaCarregando]) => {
  if (!estaVisivel || estaCarregando || !comentarios.value.length) return

  animarNumero({ para: mediaReal.value, aoAtualizar: (valor) => (mediaExibida.value = valor) })
})

function estrelas(nota) {
  const cheias = notaValida(nota)
  return '★'.repeat(cheias) + '☆'.repeat(5 - cheias)
}

async function carregar() {
  try {
    comentarios.value = await listarComentarios()
  } catch {
    indisponivel.value = true
  } finally {
    carregando.value = false
  }
}

onMounted(() => {
  carregar()
  aoAparecer(secao.value, () => (visivel.value = true))
})
</script>

<template>
  <section ref="secao" id="depoimentos" class="bg-amarelo py-20 text-azul-tinta md:py-28">
    <div class="mx-auto max-w-6xl px-5">
      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div class="max-w-2xl">
          <p v-reveal="0" class="eyebrow">Prova social</p>
          <h2 v-reveal="100" class="titulo-secao">O que dizem os visitantes</h2>
        </div>
        <p v-if="comentarios.length" class="flex items-baseline gap-2 font-semibold">
          <span class="font-display text-6xl leading-none tabular-nums">{{ mediaFormatada }}</span>
          <span>de 5 · {{ comentarios.length }} avaliações</span>
        </p>
      </div>

      <p v-if="carregando" class="mt-10 font-semibold text-azul-tinta/70" role="status">Carregando comentários…</p>

      <p v-else-if="indisponivel" class="mt-10 font-semibold text-azul-tinta/70">
        Não foi possível carregar os comentários agora.
      </p>

      <p v-else-if="!comentarios.length" class="mt-10 font-semibold text-azul-tinta/70">
        Ainda não há comentários publicados. Seja o primeiro a contar como foi o passeio!
      </p>

      <ul v-else class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="(comentario, indice) in comentarios"
          :key="comentario.id"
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
            <span class="font-bold">{{ comentario.nome }}</span>
            <span class="text-azul-tinta/60"> · {{ formatarData(comentario.criado_em) }}</span>
          </footer>
        </li>
      </ul>

      <FormComentario class="mt-14" />
    </div>
  </section>
</template>
