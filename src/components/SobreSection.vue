<script setup>
import { guia } from '@/config/guia'

// Cada destaque ganha um bloco de cor da bandeira, em sequência.
const estilosDeBloco = [
  'bg-amarelo text-azul-tinta',
  'bg-verde text-white',
  'bg-white text-azul-tinta',
]

function estiloDoBloco(indice) {
  return estilosDeBloco[indice % estilosDeBloco.length]
}

function numero(indice) {
  return String(indice + 1).padStart(2, '0')
}
</script>

<template>
  <section id="sobre" class="bg-azul py-20 text-white md:py-28">
    <div class="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-start">
      <div>
        <p v-reveal="0" class="eyebrow text-amarelo">Quem faz o passeio</p>
        <h2 v-reveal="100" class="titulo-secao">Sobre o guia</h2>
        <div class="mt-6 space-y-4 text-lg leading-relaxed text-white/90">
          <p v-for="(paragrafo, indice) in guia.sobre" :key="paragrafo" v-reveal="200 + indice * 100">{{ paragrafo }}</p>
        </div>
      </div>

      <ul class="grid gap-4">
        <li
          v-for="(destaque, indice) in guia.destaques"
          :key="destaque.titulo"
          v-reveal="indice * 120"
          class="flex gap-5 p-6 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none"
          :class="estiloDoBloco(indice)"
        >
          <span class="font-display text-5xl leading-none">{{ numero(indice) }}</span>
          <div>
            <h3 class="font-display text-2xl leading-tight uppercase">{{ destaque.titulo }}</h3>
            <p class="mt-1 font-medium opacity-90">{{ destaque.texto }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
