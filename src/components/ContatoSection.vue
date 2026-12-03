<script setup>
import { guia } from '@/config/guia'
import { linkWhatsapp } from '@/lib/utils'
</script>

<template>
  <section id="contato" class="bg-verde py-20 text-white md:py-28">
    <div class="mx-auto max-w-4xl px-5 text-center">
      <p v-reveal="0" class="eyebrow text-amarelo">Vamos conversar</p>
      <h2 v-reveal="100" class="titulo-secao">Marque seu passeio</h2>
      <p v-reveal="200" class="mx-auto mt-4 max-w-xl text-lg font-medium text-white/90">
        Me chame no WhatsApp para combinar datas, tamanho do grupo e o roteiro que você quer fazer.
      </p>

      <a
        v-reveal="300"
        :href="linkWhatsapp()"
        target="_blank"
        rel="noopener"
        class="btn-cta mt-8 w-full text-xl sm:w-auto"
      >
        {{ guia.whatsapp.rotulo }}
      </a>

      <ul class="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
        <li v-for="(rede, indice) in guia.redes" :key="rede.nome" v-reveal="400 + indice * 100">
          <a
            :href="rede.url"
            target="_blank"
            rel="noopener"
            class="flex min-h-11 flex-col items-center justify-center bg-white p-5 text-azul-tinta transition-colors duration-300 hover:bg-amarelo"
          >
            <span class="font-display text-2xl tracking-wide uppercase">{{ rede.nome }}</span>
            <span class="text-sm font-semibold text-azul-tinta/75">{{ rede.usuario }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
