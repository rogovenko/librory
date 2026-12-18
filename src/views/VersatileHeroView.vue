<script setup lang="ts">
import ProjectCase from '@/components/ProjectCase.vue'
import ScreenshotLink from '@/components/ScreenshotLink.vue'
import { projects } from '@/data/projects'

const project = projects.find(({ slug }) => slug === 'versatile-hero')!
</script>

<template>
  <ProjectCase :project="project" duration="3 months">
    <template #summary>
      <p>
        In this roguelike, you build the island as your knight explores it. Rotating a tile can
        open a path to treasure, but every step costs stamina.
      </p>
      <p>
        The client played my prototype and funded the demo. As the only programmer,
        I designed the game’s architecture in Unity, built the levels and made the 3D models.
      </p>
    </template>
    <template #credit>Android demo published by No Mirage · About an hour of gameplay</template>
    <template #video>
      <video
        controls
        playsinline
        preload="none"
        width="1920"
        height="1080"
        :poster="project.videoPoster?.src"
        :src="project.video"
        aria-label="Versatile Hero gameplay and development overview"
      ></video>
    </template>

    <dt>Map design</dt>
    <dd>
      I designed the tiles so the knight’s condition changes which route looks best. Of these
      <ScreenshotLink :image="project.images[2]">three location cards</ScreenshotLink>, Troll Bridge
      matches the current tile. But if the knight is low on stamina, the inn at Forest Village
      makes a detour worthwhile.
    </dd>
    <dt>Level design tools</dt>
    <dd>
      I built tools in Unity for creating levels and tuning game balance. I designed the routes
      and encounters across three biomes — the forest, the swamp and the graveyard.
    </dd>
    <dt>Combat and progression</dt>
    <dd>
      I made combat automatic once the player commits to a fight. Players can inspect an enemy
      first and decide whether to risk the encounter or come back with better gear. I balanced
      combat, quests and equipment across the journey to the final boss.
    </dd>
    <dt>3D art and effects</dt>
    <dd>
      I made the models with Blender and AI tools, using a shared palette and Flat Kit shaders
      across the three biomes. I also created the item and location icons, added visual effects
      and selected music and sound effects from public libraries.
    </dd>
    <dt>Interface</dt>
    <dd>
      I mapped out the player flows and drew the wireframes. A freelance UI designer turned
      them into the final interface.
    </dd>
    <dt>Release</dt>
    <dd>
      I integrated Unity Gaming Services analytics and handled the Google Play release for No Mirage.
      The WebGL build lets you try the game in a browser.
    </dd>
  </ProjectCase>
</template>

<style scoped>
video {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--radius-lg);
  background: black;
}
</style>
