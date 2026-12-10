<script setup>
import { computed, ref } from 'vue'
import { linkWhatsapp } from '@/lib/utils'

const LIMITE_NOME = 40
const LIMITE_MENSAGEM = 400
const MINIMO_MENSAGEM = 10
const NOTAS = [1, 2, 3, 4, 5]

const nome = ref('')
const nota = ref(5)
const mensagem = ref('')
const enviado = ref(false)

const restantes = computed(() => LIMITE_MENSAGEM - mensagem.value.length)

// Nada é publicado direto: o comentário vai para o WhatsApp do guia, que revisa antes de exibir.
function enviar() {
  const texto = [
    'Novo comentário para o site:',
    `Nome: ${nome.value.trim()}`,
    `Nota: ${nota.value} de 5`,
    `Comentário: ${mensagem.value.trim()}`,
  ].join('\n')

  window.open(linkWhatsapp(texto), '_blank', 'noopener')
  enviado.value = true
}

function novoComentario() {
  nome.value = ''
  nota.value = 5
  mensagem.value = ''
  enviado.value = false
}
</script>

<template>
  <div v-reveal="200" class="border-2 border-azul-tinta bg-white p-6 md:p-10">
    <div v-if="enviado" role="status" class="flex flex-col items-start gap-4">
      <p class="font-display text-3xl uppercase">Obrigado pelo comentário!</p>
      <p class="font-medium text-azul-tinta/80">
        A conversa abriu no WhatsApp. Envie a mensagem por lá para que o guia possa revisar e publicar.
      </p>
      <button type="button" class="btn-cta" @click="novoComentario">Escrever outro</button>
    </div>

    <form v-else class="grid gap-6" @submit.prevent="enviar">
      <div>
        <h3 class="font-display text-3xl leading-tight uppercase">Deixe seu comentário</h3>
        <p class="mt-2 text-sm font-medium text-azul-tinta/75">
          Seu texto vai para o WhatsApp do guia, que revisa antes de publicar.
        </p>
      </div>

      <div class="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <label class="grid gap-2">
          <span class="text-xs font-bold tracking-wider uppercase">Seu nome</span>
          <input
            v-model="nome"
            type="text"
            required
            minlength="2"
            :maxlength="LIMITE_NOME"
            autocomplete="given-name"
            class="campo"
          />
        </label>

        <fieldset class="grid gap-2">
          <legend class="text-xs font-bold tracking-wider uppercase">Sua nota</legend>
          <div class="flex gap-1">
            <label v-for="valor in NOTAS" :key="valor" class="cursor-pointer">
              <input v-model.number="nota" type="radio" name="nota" :value="valor" class="sr-only" />
              <span
                class="inline-block px-1 text-3xl leading-none transition-transform duration-200 hover:scale-110"
                :class="valor <= nota ? 'text-verde' : 'text-azul-tinta/25'"
                aria-hidden="true"
              >★</span>
              <span class="sr-only">{{ valor }} de 5</span>
            </label>
          </div>
        </fieldset>
      </div>

      <label class="grid gap-2">
        <span class="text-xs font-bold tracking-wider uppercase">Comentário</span>
        <textarea
          v-model="mensagem"
          required
          :minlength="MINIMO_MENSAGEM"
          :maxlength="LIMITE_MENSAGEM"
          rows="4"
          class="campo resize-y"
        />
        <span class="text-right text-xs font-semibold text-azul-tinta/60" aria-live="polite">
          {{ restantes }} caracteres restantes
        </span>
      </label>

      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-xs font-medium text-azul-tinta/60">Nada é salvo no site: a mensagem é aberta no seu WhatsApp.</p>
        <button type="submit" class="btn-cta">Enviar pelo WhatsApp</button>
      </div>
    </form>
  </div>
</template>
