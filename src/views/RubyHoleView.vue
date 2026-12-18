<script setup lang="ts">
import ProjectCase from '@/components/ProjectCase.vue'
import ScreenshotLink from '@/components/ScreenshotLink.vue'
import VideoPreview from '@/components/VideoPreview.vue'
import { projects } from '@/data/projects'

const project = projects.find(({ slug }) => slug === 'ruby-hole')!
const poster = { src: '/ruby-hole/poster.webp', alt: 'Ruby Hole', width: 960, height: 720 }
</script>

<template>
  <ProjectCase :project="project" event="Ludum Dare 57" duration="3 days">
    <template #summary>
      <p>
        You have one tile left. Do you use it to reach a ruby or seal a mushroom cave and earn
        enough tiles to keep digging?
      </p>
      <p>
        Our team made this browser puzzle in three days for Ludum Dare 57. I programmed the
        game in TypeScript with Phaser, including the tile placement rules inspired by Carcassonne.
      </p>
    </template>
    <template #credit>
      On itch.io, I’m credited as librory alongside Epic Logo Games studio and 4adOFF.
    </template>
    <template #video>
      <VideoPreview v-if="project.video" :src="project.video" :image="poster" />
    </template>

    <dt>Tile placement</dt>
    <dd>
      I wrote the placement rules for tunnels and mushroom caves. A rotated piece has to match
      every tile it touches. A tunnel can line up on the left while a cave on the right still
      prevents the move.
    </dd>
    <dt>Cave rewards</dt>
    <dd>
      My code awards tiles only when the entire cave is closed. The
      <ScreenshotLink :image="project.images[0]">pink cave on the right</ScreenshotLink> touches the
      edge of the map. I counted that edge as a wall, so players can close a cave there
      without spending another tile.
    </dd>
    <dt>Story and events</dt>
    <dd>
      I built the dialogue and event screens that follow the two miners as they dig through
      three biomes.
    </dd>
  </ProjectCase>
</template>
