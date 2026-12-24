<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import BlogMeta from './BlogMeta.vue'
import CaseByline from './CaseByline.vue'
import ProjectMedia from './ProjectMedia.vue'
import type { BlogPost, Language } from '@/data/blog'

defineProps<{ post: BlogPost }>()

// The URL always opens in English, including a document restored from the back/forward cache.
const language = ref<Language>('en')
const interactive = ref(false)
function resetLanguage() {
  language.value = 'en'
}
onMounted(() => {
  interactive.value = true
  window.addEventListener('pageshow', resetLanguage)
})
onUnmounted(() => window.removeEventListener('pageshow', resetLanguage))
</script>

<template>
  <article id="top" class="article container" :lang="language">
    <div class="toolbar">
      <RouterLink class="back" to="/#blog">
        {{ language === 'en' ? '← Blog' : '← Блог' }}
      </RouterLink>
      <div
        v-if="interactive"
        class="languages"
        role="group"
        :aria-label="language === 'en' ? 'Article language' : 'Язык статьи'"
      >
        <button type="button" lang="en" :aria-pressed="language === 'en'" @click="language = 'en'">
          English
        </button>
        <button type="button" lang="ru" :aria-pressed="language === 'ru'" @click="language = 'ru'">
          Русский
        </button>
      </div>
    </div>
    <header>
      <BlogMeta :post="post" :language="language" />
      <h1 lang="en">{{ post.title }}</h1>
      <CaseByline />
      <ProjectMedia
        :image="{ ...post.cover, alt: language === 'ru' ? post.cover.ruAlt : post.cover.alt }"
      />
    </header>
    <div class="text">
      <slot :language="language" />
    </div>
  </article>
</template>

<style scoped>
.article {
  padding-block: var(--space-8) var(--space-16);
}
.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 2.25rem;
  margin-bottom: var(--space-8);
  color: var(--text-muted);
  font-size: var(--text-sm);
}
.back:hover {
  color: var(--accent);
}
.languages {
  display: flex;
  padding: 2px;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
}
.languages button {
  color: var(--text-muted);
  padding: var(--space-1) var(--space-3);
  border-radius: var(--radius-sm);
}
.languages button:hover {
  color: var(--text);
}
.languages button[aria-pressed='true'] {
  color: var(--accent);
  background: var(--accent-soft);
}
h1 {
  font-size: var(--text-2xl);
  line-height: 1.12;
  letter-spacing: -0.035em;
  text-wrap: balance;
  margin-block: var(--space-3);
}
figure {
  margin-block: var(--space-8);
}
.text {
  color: var(--text);
  font-size: clamp(1.0625rem, 1rem + 0.3vw, 1.1875rem);
  line-height: 1.72;
  overflow-wrap: anywhere;
}
.text :deep(p) {
  margin-block: 1em;
  text-wrap: pretty;
}
.text :deep(h2) {
  letter-spacing: -0.025em;
  margin-block: 2em 0.8em;
  font-size: var(--text-xl);
  text-wrap: balance;
}
.text :deep(a) {
  text-decoration: underline;
  text-underline-offset: 0.19em;
  text-decoration-thickness: 1px;
  text-decoration-color: var(--accent);
}
.text :deep(a:hover) {
  color: var(--accent);
}
.text :deep(blockquote) {
  border-left: 2px solid var(--accent);
  margin-block: 1.5em;
  padding-inline-start: var(--space-6);
  font-style: italic;
}
.text :deep(strong) {
  font-weight: 600;
}
.text :deep(.closing) {
  color: var(--accent);
  font-weight: 500;
  font-size: var(--text-xl);
  margin-bottom: 0;
}
@media (max-width: 32rem) {
  .article {
    padding-top: var(--space-4);
  }
  figure,
  .toolbar {
    margin-bottom: var(--space-6);
  }
}
</style>
