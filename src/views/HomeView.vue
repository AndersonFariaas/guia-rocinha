<script setup>
import SiteHeader from '@/components/SiteHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import MarqueeBand from '@/components/MarqueeBand.vue'
import ServicosSection from '@/components/ServicosSection.vue'
import SobreSection from '@/components/SobreSection.vue'
import GaleriaSection from '@/components/GaleriaSection.vue'
import MapaSection from '@/components/MapaSection.vue'
import ComentariosSection from '@/components/ComentariosSection.vue'
import ContatoSection from '@/components/ContatoSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import WhatsAppFab from '@/components/WhatsAppFab.vue'
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection />
    <MarqueeBand />
    <ServicosSection />
    <SobreSection />
    <GaleriaSection />
    <MapaSection />
    <ComentariosSection />
    <ContatoSection />
  </main>
  <SiteFooter />
  <WhatsAppFab />
</template>
