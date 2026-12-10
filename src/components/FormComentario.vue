<script setup>
import { computed, ref } from 'vue'
import { enviarComentario } from '@/services/comentarios'

const LIMITE_NOME = 40
const LIMITE_MENSAGEM = 400
const MINIMO_MENSAGEM = 10
const NOTAS = [1, 2, 3, 4, 5]

const formulario = ref(null)
const nome = ref('')
const nota = ref(5)
const mensagem = ref('')
const status = ref('preenchendo') // 'preenchendo' | 'enviando' | 'enviado' | 'erro'

const restantes = computed(() => LIMITE_MENSAGEM - mensagem.value.length)
const enviando = computed(() => status.value === 'enviando')

async function enviar() {
  status.value = 'enviando'

  try {
    await enviarComentario({
      nome: nome.value.trim(),
      nota: nota.value,
      mensagem: mensagem.value.trim(),
    })
    status.value = 'enviado'
  } catch {
    status.value = 'erro'
  }
}

function novoComentario() {
  formulario.value?.reset()
  nome.value = ''
  nota.value = 5
  mensagem.value = ''
  status.value = 'preenchendo'
}
</script>

<template>
  <div v-reveal="200" class="border-2 border-azul-tinta bg-white p-6 md:p-10">
    <div v-if="status === 'enviado'" role="status" class="flex flex-col items-start gap-4">
      <p class="font-display text-3xl uppercase">Obrigado pelo comentário!</p>
      <p class="font-medium text-azul-tinta/80">
        Ele será publicado depois de revisado pelo guia.
      </p>
      <button type="button" class="btn-cta" @click="novoComentario">Escrever outro</button>
    </div>

    <form v-else ref="formulario" class="grid gap-6" @submit.prevent="enviar">
      <div>
        <h3 class="font-display text-3xl leading-tight uppercase">Deixe seu comentário</h3>
        <p class="mt-2 text-sm font-medium text-azul-tinta/75">
          Os comentários passam por revisão antes de aparecer aqui.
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
            :disabled="enviando"
            class="campo"
          />
        </label>

        <fieldset class="grid gap-2" :disabled="enviando">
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
          :disabled="enviando"
          class="campo resize-y"
        />
        <span class="text-right text-xs font-semibold text-azul-tinta/60" aria-live="polite">
          {{ restantes }} caracteres restantes
        </span>
      </label>

      <p v-if="status === 'erro'" role="alert" class="font-semibold text-red-700">
        Não foi possível enviar agora. Tente novamente em instantes.
      </p>

      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-xs font-medium text-azul-tinta/60">Seu nome e comentário são guardados apenas para revisão.</p>
        <button type="submit" class="btn-cta disabled:pointer-events-none disabled:opacity-60" :disabled="enviando">
          {{ enviando ? 'Enviando…' : 'Enviar comentário' }}
        </button>
      </div>
    </form>
  </div>
</template>
