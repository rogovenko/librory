<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/data/projects'

const props = defineProps<{ project: Project }>()

const facts = computed(() => {
  const { role, platforms, details } = props.project
  if (!details) return null
  return {
    Role: role,
    Genre: details.genre,
    Type: details.type,
    Platforms: platforms,
    Engine: details.engine,
    Tech: details.tech.join(' · '),
  }
})
</script>

<template>
  <dl v-if="facts" class="facts" aria-label="Project details">
    <div v-for="(value, label) in facts" :key="label">
      <dt>{{ label }}</dt>
      <dd>{{ value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.facts {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: var(--space-4) var(--space-6);
  padding: var(--space-4) var(--space-6);
  background: var(--bg-subtle);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}

.facts dt {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent);
}

.facts dd {
  margin-top: var(--space-1);
  font-size: var(--text-sm);
  line-height: 1.5;
  text-wrap: pretty;
}

@media (max-width: 42rem) {
  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: var(--space-4);
    column-gap: var(--space-3);
  }
}

@media (max-width: 22rem) {
  .facts {
    grid-template-columns: 1fr;
    row-gap: var(--space-2);
  }

  .facts > div {
    display: grid;
    grid-template-columns: 5rem 1fr;
    gap: var(--space-2);
  }

  .facts dd {
    margin-top: 0;
  }
}
</style>
