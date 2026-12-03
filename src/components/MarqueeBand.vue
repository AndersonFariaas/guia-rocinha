<script setup>
// Faixa de texto em loop contínuo. Decorativa: o conteúdo real está nas seções.
const palavras = ['Passeios', 'História', 'Cultura', 'Comunidade', 'Vida real', 'Rocinha', 'Cristo Redentor', 'Rio de Janeiro']
</script>

<template>
  <div aria-hidden="true" class="overflow-hidden bg-amarelo py-4 text-azul-tinta">
    <div class="marquee-track flex w-max font-display text-3xl uppercase md:text-4xl">
      <p v-for="copia in 2" :key="copia" class="flex shrink-0 items-center gap-8 pr-8">
        <template v-for="palavra in palavras" :key="palavra">
          <span class="whitespace-nowrap">{{ palavra }}</span>
          <span class="text-verde">◆</span>
        </template>
      </p>
    </div>
  </div>
</template>

<style scoped>
.marquee-track {
  animation: deslizar 30s linear infinite;
}

@keyframes deslizar {
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
  }
}
</style>
