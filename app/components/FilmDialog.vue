<script setup lang="ts">
import { X, ArrowRight } from '@lucide/vue'
import { films, useFilm } from '~/films'
const active = useFilm()
const modal = ref<HTMLDialogElement>()
watch(active, async (f) => {
  await nextTick()
  if (f) modal.value?.showModal()
  else modal.value?.close()
})
const route = useRoute()
watch(
  () => route.fullPath,
  () => (active.value = null),
)
</script>
<template>
  <dialog
    ref="modal"
    class="film-dialog"
    @cancel="active = null"
    @click.self="active = null"
    :aria-label="active?.title"
  >
    <div v-if="active">
      <div class="heading">
        <strong>{{ active.title }} · Studio footage</strong
        ><button aria-label="Close video" @click="active = null"><X /></button>
      </div>
      <video
        :key="active.id"
        playsinline
        muted
        autoplay
        controls
        loop
        :src="'/films/' + active.id + '.mp4'"
        :poster="'/films/' + active.id + '.jpg'"
        :aria-label="active.desc"
      ></video>
      <div class="film-footer">
        <div>
          <button
            v-for="f in films"
            :aria-label="'Switch to ' + f.title"
            :key="f.id"
            :class="{ chosen: f.id === active.id }"
            @click="active = f"
          >
            <img :src="'/films/' + f.id + '.jpg'" alt="" />
          </button>
        </div>
        <NuxtLink to="/#planner" @click="active = null"
          >Plan a studio <ArrowRight :size="16"
        /></NuxtLink>
      </div>
    </div>
  </dialog>
</template>
