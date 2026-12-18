<script setup lang="ts">
import DiamondMark from './DiamondMark.vue'
import { profile } from '@/data/profile'
import upworkLogo from '@/assets/upwork.svg?raw'

const upwork = profile.links.find(({ label }) => label === 'Upwork')!
</script>

<template>
  <section id="top" class="intro section">
    <div class="container">
      <p v-reveal class="eyebrow">
        Portfolio · 2026
        <span v-if="profile.available" class="availability">
          <DiamondMark :size="6" />
          {{ profile.availabilityNote }}
        </span>
      </p>

      <h1 v-reveal="60" class="name">{{ profile.name }}</h1>

      <p v-reveal="120" class="role">
        {{ profile.role }} <span class="location">{{ profile.location }}</span>
      </p>

      <p v-reveal="180" class="prose intro-text">{{ profile.intro }}</p>

      <div v-reveal="240" class="intro-actions">
        <a class="action-pill" href="#contact">
          Contact
          <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
            <path
              d="M6 2v8M2.5 6.5 6 10l3.5-3.5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>
        <a
          class="action-pill"
          :href="upwork.href"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Upwork profile (opens in a new tab)"
        >
          <span class="upwork-logo" :innerHTML="upworkLogo" aria-hidden="true"></span>
          Upwork
          <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
            <path
              d="M3 9 9 3M4.2 3H9v4.8"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro {
  padding-top: var(--space-24);
}

.name {
  font-size: var(--text-2xl);
  margin-top: var(--space-4);
  margin-left: -0.04em;
}

.role {
  font-size: var(--text-md);
  color: var(--text-muted);
  margin-top: var(--space-2);
}

.intro-text {
  margin-top: var(--space-6);
  font-size: var(--text-md);
  line-height: 1.75;
  text-wrap: pretty;
}

.eyebrow,
.intro-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
}

.location::before {
  content: '· ';
}

.intro-actions {
  margin-top: var(--space-8);
}

.availability {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--accent);
}

.intro-actions .action-pill {
  justify-content: center;
  min-height: 2rem;
  line-height: 1;
  gap: var(--space-2);
  color: var(--text-muted);
}

.intro-actions .action-pill:hover {
  color: var(--text);
}

.upwork-logo {
  width: 20px;
  height: 20px;
  color: var(--accent);
}

@media (max-width: 40rem) {
  .intro {
    padding-top: var(--space-16);
  }

  .location {
    display: block;
    font-size: var(--text-base);
  }

  .location::before {
    content: none;
  }

  .intro-actions {
    gap: var(--space-2);
  }
}

@media (max-width: 35rem) {
  .intro-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    max-width: 18.75rem;
  }

  .intro-actions .action-pill {
    padding-inline: var(--space-1);
  }
}

.upwork-logo :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
  fill: currentColor;
}
</style>
