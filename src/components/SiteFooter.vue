<script setup>
import { guia } from '@/config/guia'

const anoAtual = new Date().getFullYear()
</script>

<template>
  <footer class="border-t-8 border-amarelo bg-azul-tinta py-8 text-center text-sm font-medium text-white/75">
    <p>© {{ anoAtual }} {{ guia.nome }}. Todos os direitos reservados.</p>
  </footer>
</template>
