<script setup lang="ts">
import { computed } from 'vue'
import DiamondMark from './DiamondMark.vue'
import type { BlogPost, Language } from '@/data/blog'

const props = defineProps<{ post: BlogPost; language: Language }>()
const date = computed(() =>
  new Intl.DateTimeFormat(props.language === 'en' ? 'en-US' : 'ru-RU', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(props.post.published)),
)
</script>

<template>
  <p class="meta eyebrow">
    <DiamondMark class="mark" />
    <span>{{ language === 'en' ? 'Essay' : 'Эссе' }}</span>
    <span class="divider" aria-hidden="true">/</span>
    <time :datetime="post.published">{{ date }}</time>
    <span class="divider" aria-hidden="true">/</span>
    <span>{{ post.minutes }} {{ language === 'en' ? 'min read' : 'мин чтения' }}</span>
  </p>
</template>

<style scoped>
.meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-1) var(--space-2);
  color: var(--text-muted);
  white-space: nowrap;
}
.mark {
  color: var(--accent);
}
.divider {
  color: var(--text-faint);
}
@media (max-width: 23rem) {
  .meta {
    letter-spacing: 0.04em;
    column-gap: var(--space-1);
  }
}
</style>
