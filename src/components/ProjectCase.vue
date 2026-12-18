<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '@/data/projects'
import CaseByline from './CaseByline.vue'
import ProjectFacts from './ProjectFacts.vue'
import ProjectGallery from './ProjectGallery.vue'

const props = defineProps<{ project: Project; duration: string; event?: string }>()

const eyebrow = computed(() => {
  const { project, event, duration } = props
  const context = event ?? (project.details ? null : project.platforms)
  return [project.year, context, duration].filter(Boolean).join(' · ')
})
</script>

<template>
  <article class="case container">
    <RouterLink class="back" to="/#work">← All work</RouterLink>
    <header>
      <p class="eyebrow">{{ eyebrow }}</p>
      <h1>
        {{ project.title }}
        <span v-if="project.details" class="genre">{{ project.details.genre }}</span>
      </h1>
      <CaseByline />
      <div class="summary">
        <slot name="summary" />
      </div>
      <div class="actions">
        <a v-if="project.demoPath" class="action-pill" :href="project.demoPath">
          Play in browser →
        </a>
        <a
          v-for="link in project.links"
          :key="link.href"
          class="action-pill"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ link.label }} ↗
        </a>
      </div>
      <p class="credit"><slot name="credit" /></p>
      <ProjectFacts :project="project" class="details" />
    </header>

    <slot name="video" />

    <section>
      <h2>My role</h2>
      <p v-if="!project.details" class="role">{{ project.role }}</p>
      <dl class="contributions">
        <slot />
      </dl>
    </section>

    <section>
      <h2>Screenshots</h2>
      <ProjectGallery :images="project.images" />
    </section>
  </article>
</template>

<style scoped>
.case {
  padding-block: var(--space-8) var(--space-16);
}

.back,
.credit,
.role {
  color: var(--text-muted);
  font-size: var(--text-sm);
}

.back:hover {
  text-decoration: underline;
}

header {
  margin-block: var(--space-6);
}

.eyebrow {
  color: var(--accent);
}

h1 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-1) var(--space-4);
  margin-block: 0.3em;
  font-size: var(--text-2xl);
}

.genre {
  color: var(--text-muted);
  font-size: var(--text-md);
  font-weight: 400;
  letter-spacing: normal;
}

.summary {
  display: grid;
  gap: var(--space-3);
  max-width: 70ch;
  color: var(--text-muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-top: var(--space-6);
}

.credit {
  margin-top: var(--space-3);
  text-wrap: pretty;
}

.details {
  margin-top: var(--space-6);
}

section {
  margin-top: var(--space-12);
}

h2 {
  font-size: var(--text-xl);
  padding-bottom: var(--space-3);
  border-bottom: 1px solid var(--border-strong);
  margin-bottom: var(--space-4);
}

.role {
  margin-bottom: var(--space-6);
}

.contributions {
  display: grid;
  grid-template-columns: 1fr 2.2fr;
  gap: var(--space-6);
}

:slotted(dt) {
  font-weight: 600;
}

:slotted(dd) {
  color: var(--text-muted);
}

@media (max-width: 36rem) {
  .contributions {
    grid-template-columns: 1fr;
    gap: var(--space-1);
  }

  :slotted(dt:not(:first-child)) {
    margin-top: var(--space-4);
  }
}
</style>
