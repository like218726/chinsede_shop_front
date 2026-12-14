<script setup lang="ts">
import { ChevronLeft, ChevronRight } from '@lucide/vue'
import type { Product } from '~/catalog'
defineProps<{ title: string; items: Product[] }>()
const track = ref<HTMLElement>()
function move(direction: number) {
  const el = track.value!
  const step =
    el.children[1]!.getBoundingClientRect().left -
    el.children[0]!.getBoundingClientRect().left
  const end = el.scrollWidth - el.clientWidth
  const left =
    direction < 0 && el.scrollLeft < 2
      ? end
      : direction > 0 && el.scrollLeft >= end - 2
        ? 0
        : el.scrollLeft + step * direction
  el.scrollTo({ left, behavior: 'smooth' })
}
</script>
<template>
  <section class="section rail">
    <div class="heading">
      <h2>{{ title }}</h2>
      <div class="arrows">
        <button aria-label="Previous products" @click="move(-1)">
          <ChevronLeft /></button
        ><button aria-label="Next products" @click="move(1)">
          <ChevronRight />
        </button>
      </div>
    </div>
    <div ref="track" class="track">
      <ProductCard v-for="p in items" :key="p.slug" :p="p" />
    </div>
  </section>
</template>
