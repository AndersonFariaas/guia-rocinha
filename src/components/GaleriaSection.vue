<script setup>
import { guia } from '@/config/guia'

const fotos = guia.galeria
</script>

<template>
  <section id="lugares" class="bg-papel py-20 md:py-28">
    <div class="mx-auto max-w-6xl px-5">
      <div class="max-w-2xl">
        <p v-reveal="0" class="eyebrow">Por onde passamos</p>
        <h2 v-reveal="100" class="titulo-secao">Lugares visitados</h2>
        <p v-reveal="200" class="mt-4 text-lg font-medium text-azul-tinta/80">Alguns cantos da comunidade que fazem parte dos roteiros.</p>
      </div>

      <p v-if="!fotos.length" v-reveal="200" class="mt-10 text-azul-tinta/70">Em breve, novas fotos.</p>

      <ul v-else class="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
        <li
          v-for="(foto, indice) in fotos"
          :key="foto.src"
          v-reveal="indice * 90"
          class="group moldura overflow-hidden bg-white"
        >
          <figure>
            <div class="aspect-[4/3] overflow-hidden bg-verde/20">
              <img
                :src="foto.src"
                :alt="foto.titulo"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover transition-transform duration-700 ease-[--ease-visor] motion-safe:group-hover:scale-105"
              />
            </div>
            <figcaption class="p-5">
              <p v-if="foto.lugar" class="inline-block bg-verde px-2 py-1 text-xs font-bold tracking-wider text-white uppercase">
                {{ foto.lugar }}
              </p>
              <h3 class="mt-3 font-display text-2xl leading-tight uppercase">{{ foto.titulo }}</h3>
              <p v-if="foto.legenda" class="mt-1 text-sm font-medium text-azul-tinta/75">{{ foto.legenda }}</p>
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>
