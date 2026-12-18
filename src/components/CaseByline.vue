<script setup lang="ts">
import { profile } from '@/data/profile'
</script>

<template>
  <p class="byline">
    <RouterLink to="/#about">{{ profile.name }}</RouterLink>
    <a class="link" :href="`mailto:${profile.email}`">{{ profile.email }}</a>
  </p>
</template>

<style scoped>
.byline {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-3);
  margin-bottom: var(--space-4);
  color: var(--text-muted);
  font-size: var(--text-sm);
}

a:hover {
  color: var(--accent);
}
</style>
