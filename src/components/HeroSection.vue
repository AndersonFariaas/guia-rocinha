<script setup>
import { guia } from '@/config/guia'
import { linkWhatsapp } from '@/lib/utils'

// Primeira e última palavra do nome: "Maria da Silva" -> "MS".
const palavrasDoNome = guia.nome.split(' ').filter(Boolean)
const iniciais = `${palavrasDoNome[0]?.[0] ?? ''}${palavrasDoNome.at(-1)?.[0] ?? ''}`.toUpperCase()
</script>

<template>
  <section id="inicio" class="relative overflow-hidden bg-verde text-white">
    <div aria-hidden="true" class="absolute inset-x-0 top-0 h-2 bg-amarelo" />
    <div aria-hidden="true" class="flutuar absolute -top-24 -right-24 size-72 rotate-45 bg-azul/40 md:size-112" />

    <div class="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
      <div>
        <p class="eyebrow intro text-amarelo" style="--atraso: 100ms">Guia de turismo · Rio de Janeiro</p>
        <h1 class="intro mt-4 font-display text-[clamp(3.75rem,15vw,9.5rem)] leading-[0.85] uppercase" style="--atraso: 220ms">
          {{ guia.nome }}
        </h1>
        <p class="intro mt-6 max-w-lg text-lg leading-snug font-semibold text-white/95 md:text-xl" style="--atraso: 340ms">
          {{ guia.frase }}
        </p>

        <div class="intro mt-9 flex flex-col gap-3 sm:flex-row" style="--atraso: 460ms">
          <a :href="linkWhatsapp()" target="_blank" rel="noopener" class="btn-cta">Agendar pelo WhatsApp</a>
          <a href="#lugares" class="btn-ghost">Ver lugares</a>
        </div>
      </div>

      <div class="relative mx-auto w-full max-w-sm md:max-w-none">
        <div aria-hidden="true" class="intro absolute inset-0 translate-x-4 translate-y-4 bg-amarelo" style="--atraso: 480ms" />
        <div v-tilt class="intro-foto relative aspect-[4/5] overflow-hidden bg-azul" style="--atraso: 300ms">
          <img
            v-if="guia.fotoGuia"
            :src="guia.fotoGuia"
            :alt="`Foto de ${guia.nome}`"
            loading="eager"
            fetchpriority="high"
            class="h-full w-full object-cover"
          />
          <div
            v-else
            role="img"
            :aria-label="`Foto de ${guia.nome}`"
            class="flex h-full w-full items-center justify-center bg-linear-to-br from-azul to-verde-escuro"
          >
            <span class="font-display text-8xl text-amarelo">{{ iniciais }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
