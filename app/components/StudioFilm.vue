<script setup lang="ts">
import { Pause, Play, Expand } from '@lucide/vue'
import { films, useFilm } from '~/films'
import { useShop } from '~/catalog'
const props = defineProps<{ id: string }>()
const film = films.find((f) => f.id === props.id)!
const active = useFilm()
const { panel } = useShop()
const video = ref<HTMLVideoElement>()
const paused = ref(true),
  playing = ref(false),
  visible = ref(false)
let observer: IntersectionObserver
function sync() {
  const v = video.value
  if (!v) return
  if (
    !visible.value ||
    paused.value ||
    active.value ||
    panel.value ||
    document.hidden
  )
    v.pause()
  else v.play().catch(() => (playing.value = false))
}
function toggle() {
  paused.value = playing.value
  sync()
}
watch([visible, active, panel], sync)
onMounted(() => {
  paused.value = matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver(
    ([e]) => (visible.value = (e?.intersectionRatio ?? 0) > 0.18),
    { threshold: [0, 0.18, 0.2] },
  )
  observer.observe(video.value!)
  document.addEventListener('visibilitychange', sync)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  document.removeEventListener('visibilitychange', sync)
})
</script>
<template>
  <div class="reel">
    <video
      ref="video"
      muted
      playsinline
      preload="none"
      loop
      :poster="'/films/' + id + '.jpg'"
      :src="'/films/' + id + '.mp4'"
      :aria-label="film.desc"
      @play="playing = true"
      @pause="playing = false"
      @click="active = film"
    />
    <slot />
    <div class="reel-tools">
      <button
        :aria-label="(playing ? 'Pause ' : 'Play ') + film.title"
        @click="toggle"
      >
        <Pause v-if="playing" /><Play v-else /></button
      ><button :aria-label="'Expand ' + film.title" @click="active = film">
        <Expand />
      </button>
    </div>
  </div>
</template>
