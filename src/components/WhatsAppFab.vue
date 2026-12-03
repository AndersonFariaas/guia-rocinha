<script setup>
import { guia } from '@/config/guia'
import { linkWhatsapp } from '@/lib/utils'
</script>

<template>
  <a
    :href="linkWhatsapp()"
    target="_blank"
    rel="noopener"
    aria-label="Chamar no WhatsApp"
    class="intro fixed right-4 bottom-4 z-50 inline-flex min-h-14 items-center gap-2 rounded-full bg-amarelo px-5 py-3 text-sm font-bold text-azul-tinta shadow-[0_12px_32px_rgba(0,0,0,0.25)] transition-[translate,box-shadow] duration-300 ease-[--ease-visor] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)] sm:right-6 sm:bottom-6"
    style="--atraso: 900ms"
  >
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.8 14.13c-.25.7-1.44 1.33-1.98 1.41-.5.07-1.14.1-1.84-.12-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.24-5-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.6.84 2.05.92 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.7.8 2 .95.3.15.49.22.56.35.07.12.07.72-.18 1.42z" />
    </svg>
    <span>WhatsApp</span>
  </a>
</template>
