<script setup lang="ts">
import { ref } from 'vue'
import type { ProjectImage } from '@/data/projects'

defineProps<{ image: ProjectImage | undefined }>()
const dialog = ref<HTMLDialogElement | null>(null)

function open(event: MouseEvent) {
  if (!dialog.value?.showModal) return
  event.preventDefault()
  dialog.value.showModal()
}
</script>

<template>
  <template v-if="image">
    <a class="link" :href="image.src" aria-haspopup="dialog" @click.exact="open"><slot /></a>
    <dialog
      ref="dialog"
      class="screenshot-preview"
      aria-label="Game screenshot"
      @click.self="dialog?.close()"
    >
      <button type="button" aria-label="Close screenshot" @click="dialog?.close()">
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M5 5l14 14M19 5 5 19"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
          />
        </svg>
      </button>
      <img
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        loading="lazy"
      />
    </dialog>
  </template>
  <slot v-else />
</template>

<style scoped>
:global(html:has(.screenshot-preview[open])) {
  overflow: hidden;
}

.screenshot-preview {
  margin: auto;
  max-width: none;
  max-height: none;
  border: 0;
  background: transparent;
  color: var(--text);
}

.screenshot-preview::backdrop {
  background: rgb(8 8 7 / 85%);
  backdrop-filter: blur(5px);
}

button {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  margin: 0 0 var(--space-2) auto;
  border: 1px solid var(--border-strong);
  border-radius: 50%;
  background: var(--bg);
}

button:hover {
  color: var(--accent);
  border-color: var(--accent);
}

button:focus-visible {
  outline-offset: -3px;
}

img {
  width: auto;
  height: auto;
  max-width: calc(100vw - 2rem);
  max-height: calc(100vh - 5.25rem);
  max-height: calc(100dvh - 5.25rem);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
}
</style>
