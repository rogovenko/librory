<script setup lang="ts">
import BlogMeta from './BlogMeta.vue'
import ProjectMedia from './ProjectMedia.vue'
import SectionHeading from './SectionHeading.vue'
import { gamesAreTheNewBooks as post } from '@/data/blog'
</script>

<template>
  <section id="blog" class="section">
    <div class="container">
      <SectionHeading index="02" title="Blog" />
      <article v-reveal>
        <RouterLink :to="post.path" class="post" aria-labelledby="games-books-title">
          <ProjectMedia :image="post.cover" />
          <BlogMeta :post="post" language="en" />
          <h3 id="games-books-title">{{ post.title }}</h3>
          <p class="prose">{{ post.description }}</p>
        </RouterLink>
      </article>
    </div>
  </section>
</template>

<style scoped>
.post {
  display: block;
  border-radius: var(--radius-lg);
}
.post figure {
  margin-bottom: var(--space-6);
}
.prose {
  text-wrap: balance;
}
h3 {
  margin-block: var(--space-2) var(--space-3);
  font-size: var(--text-lg);
  transition: color 0.15s var(--ease);
}
.post:is(:hover, :focus-visible) h3 {
  color: var(--accent);
}
</style>
