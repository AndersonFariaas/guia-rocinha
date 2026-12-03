<script setup>
import { ref } from 'vue'
import { guia } from '@/config/guia'
import ServicoDetalhes from '@/components/ServicoDetalhes.vue'

const servicos = guia.servicos
const servicoAberto = ref(null)
</script>

<template>
  <section id="passeios" class="bg-azul-tinta py-20 text-white md:py-28">
    <div class="mx-auto max-w-6xl px-5">
      <div class="max-w-2xl">
        <p v-reveal="0" class="eyebrow text-amarelo">Roteiros e valores</p>
        <h2 v-reveal="100" class="titulo-secao">Nossos passeios</h2>
        <p v-reveal="200" class="mt-4 text-lg font-medium text-white/85">
          Escolha um roteiro para ver o trajeto, o que está incluso e as fotos.
        </p>
      </div>

      <ul v-if="servicos.length" class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(servico, indice) in servicos" :key="servico.id" v-reveal="indice * 90">
          <article class="group flex h-full flex-col bg-white text-azul-tinta transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none">
            <div class="relative aspect-[4/3] overflow-hidden bg-azul">
              <img
                v-if="servico.foto"
                :src="servico.foto"
                :alt="servico.titulo"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover transition-transform duration-700 ease-[--ease-visor] motion-safe:group-hover:scale-105"
              />
              <div
                v-else
                aria-hidden="true"
                class="flex h-full w-full items-center justify-center bg-linear-to-br from-verde to-azul"
              >
                <span class="font-display text-5xl tracking-wide text-amarelo/90 uppercase">{{ servico.categoria }}</span>
              </div>
              <span class="absolute top-3 left-3 bg-amarelo px-2.5 py-1 text-xs font-bold tracking-wider text-azul-tinta uppercase">
                {{ servico.selo }}
              </span>
            </div>

            <div class="flex flex-1 flex-col p-6">
              <p class="text-sm font-semibold text-azul-tinta/70">
                Duração: {{ servico.duracao }} · {{ servico.dificuldade }}
              </p>
              <h3 class="mt-2 font-display text-3xl leading-tight uppercase">{{ servico.titulo }}</h3>
              <p class="mt-3 flex-1 text-base leading-relaxed font-medium text-azul-tinta/85">{{ servico.descricao }}</p>

              <p class="mt-5 font-display text-2xl text-verde-escuro">{{ servico.preco }}</p>

              <button
                type="button"
                class="btn-cta mt-4 w-full"
                aria-haspopup="dialog"
                @click="servicoAberto = servico"
              >
                Ver detalhes
              </button>
            </div>
          </article>
        </li>
      </ul>
    </div>

    <ServicoDetalhes :servico="servicoAberto" @fechar="servicoAberto = null" />
  </section>
</template>
