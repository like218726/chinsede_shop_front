<script setup lang="ts">
import { films, useFilm, filmTime } from '~/films'
import { Play, ArrowRight } from '@lucide/vue'
const active = useFilm()
useSeoMeta({ title: 'Studio videos | Aurevia' })
</script>
<template>
  <main class="section">
    <div class="eyebrow">Inside the treatment room</div>
    <h1>Video library</h1>
    <p>
      These studio scenes from Mixkit illustrate facial care and LED sessions.
      They do not demonstrate specific Aurevia models.
    </p>
    <div class="film-grid">
      <div v-for="f in films" :key="f.id">
        <button
          class="poster"
          :aria-label="'Watch ' + f.title"
          @click="active = f"
        >
          <img :src="'/films/' + f.id + '.jpg'" alt="" /><Play /><small>{{
            filmTime(f.seconds)
          }}</small>
        </button>
        <h3>{{ f.title }}</h3>
        <p>{{ f.desc }}</p>
      </div>
    </div>
    <NuxtLink class="cta" to="/#academy"
      >Visit the academy <ArrowRight :size="17"
    /></NuxtLink>
  </main>
</template>
