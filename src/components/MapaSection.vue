<script setup>
import { onMounted, onUnmounted, ref, shallowRef } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { guia } from '@/config/guia'
import { prefereMovimentoReduzido } from '@/lib/animacao'

const TILES_OSM = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
const ZOOM_AO_FOCAR = 15

// Só entram no mapa os pontos com coordenadas.
const pontosNoMapa = guia.pontos.filter((ponto) => Number.isFinite(ponto.lat) && Number.isFinite(ponto.lng))

const elementoMapa = ref(null)
const mapa = shallowRef(null)
const pontoAtivo = ref(null)
const marcadores = new Map()

const iconePino = L.divIcon({
  className: 'marcador-mapa',
  html: '<span class="marcador-mapa__pino" aria-hidden="true"></span>',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -14],
})

// Conteúdo montado com textContent: nada do cadastro vira HTML.
function conteudoPopup(ponto) {
  const corpo = document.createElement('div')
  corpo.className = 'mapa-popup'

  const tipo = document.createElement('p')
  tipo.className = 'mapa-popup__tipo'
  tipo.textContent = ponto.tipo

  const nome = document.createElement('p')
  nome.className = 'mapa-popup__nome'
  nome.textContent = ponto.nome

  const descricao = document.createElement('p')
  descricao.className = 'mapa-popup__descricao'
  descricao.textContent = ponto.descricao

  corpo.append(tipo, nome, descricao)
  return corpo
}

function focar(ponto) {
  pontoAtivo.value = ponto
  mapa.value.setView([ponto.lat, ponto.lng], ZOOM_AO_FOCAR, { animate: !prefereMovimentoReduzido() })
  marcadores.get(ponto.nome)?.openPopup()
}

onMounted(() => {
  const { centro, zoom } = guia.mapa

  mapa.value = L.map(elementoMapa.value, { scrollWheelZoom: false }).setView([centro.lat, centro.lng], zoom)

  L.tileLayer(TILES_OSM, {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
  }).addTo(mapa.value)

  pontosNoMapa.forEach((ponto) => {
    const marcador = L.marker([ponto.lat, ponto.lng], { icon: iconePino, title: ponto.nome })
      .bindPopup(() => conteudoPopup(ponto))
      .addTo(mapa.value)

    marcador.on('click', () => (pontoAtivo.value = ponto))
    marcadores.set(ponto.nome, marcador)
  })

  if (pontosNoMapa.length) {
    const limites = L.latLngBounds(pontosNoMapa.map((ponto) => [ponto.lat, ponto.lng]))
    mapa.value.fitBounds(limites, { padding: [40, 40] })
  }
})

onUnmounted(() => {
  mapa.value?.remove()
  marcadores.clear()
})
</script>

<template>
  <section id="mapa" class="relative overflow-hidden bg-azul-tinta py-20 text-white md:py-28">
    <div class="mx-auto max-w-6xl px-5">
      <div class="max-w-2xl">
        <p v-reveal="0" class="eyebrow text-amarelo">Onde fica cada parada</p>
        <h2 v-reveal="100" class="titulo-secao">Mapa dos passeios</h2>
        <p v-reveal="200" class="mt-4 text-lg font-medium text-white/85">
          Escolha um ponto na lista ou toque no marcador para ver os detalhes.
        </p>
      </div>

      <div class="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div
          ref="elementoMapa"
          v-reveal="200"
          role="region"
          aria-label="Mapa com os pontos turísticos"
          class="mapa h-[28rem] overflow-hidden md:h-[34rem]"
        />

        <ul class="flex max-h-[34rem] flex-col gap-3 overflow-y-auto pr-1" aria-label="Pontos turísticos">
          <li v-for="(ponto, indice) in pontosNoMapa" :key="ponto.nome" v-reveal="indice * 80">
            <button
              type="button"
              :aria-pressed="pontoAtivo?.nome === ponto.nome"
              class="flex w-full flex-col gap-1 border border-white/15 bg-white/5 p-4 text-left transition-[background-color,border-color,translate] duration-300 motion-safe:hover:-translate-y-0.5 hover:border-amarelo aria-pressed:border-amarelo aria-pressed:bg-amarelo aria-pressed:text-azul-tinta aria-pressed:[&>span:first-child]:text-azul-tinta/70"
              @click="focar(ponto)"
            >
              <span class="text-xs font-bold tracking-wider text-amarelo uppercase">
                {{ ponto.tipo }}
              </span>
              <span class="font-display text-2xl leading-tight uppercase">{{ ponto.nome }}</span>
            </button>
          </li>
        </ul>
      </div>

      <p class="mt-4 text-xs text-white/60">Mapa de OpenStreetMap. Posições aproximadas para orientação.</p>
    </div>
  </section>
</template>
