<script setup lang="ts">
import { Check, Plus, ShoppingBag } from '@lucide/vue'
import { products, useShop } from '~/catalog'
const { money, panel, change } = useShop()
const byId = Object.fromEntries(products.map((p) => [p.slug, p]))
const setups = [
  {
    label: 'Facial studio',
    ids: ['aqua-pro', 'iris-scan', 'mist-one', 'cloud-bed', 'linen-cart'],
    text: 'Start with an imaging station and a facial console. Add a bed, steamer or trolley to fit your space.',
  },
  {
    label: 'Body studio',
    ids: ['form-duo', 'contour-rf', 'frost-duo', 'cloud-bed', 'linen-cart'],
    text: 'Choose a tabletop unit for a shared room or a rolling console for a dedicated space.',
  },
  {
    label: 'Light studio',
    ids: ['halo-led', 'ray-panel', 'cloud-bed', 'linen-cart'],
    text: 'Compare a compact canopy with a freestanding panel and pick furniture to suit the layout.',
  },
]
const room = ref(setups[0]!)
const selected = ref(room.value.ids.slice(0, 2))
function choose(i: string) {
  selected.value = selected.value.includes(i)
    ? selected.value.filter((id) => id !== i)
    : [...selected.value, i]
}
const total = computed(() =>
  selected.value.reduce((sum, i) => sum + byId[i]!.price, 0),
)
function bundle() {
  selected.value.forEach((i) => change(byId[i]!.slug, 1))
  panel.value = 'Shopping Bag'
}
function selectRoom(r: typeof room.value) {
  room.value = r
  selected.value = r.ids.slice(0, 2)
}
</script>
<template>
  <section id="planner" class="split">
    <div class="room">
      <img
        src="/studio.webp"
        loading="lazy"
        alt="Sunlit treatment room with spa bed and facial system"
      />
    </div>
    <div class="content">
      <div class="eyebrow">Studio planner</div>
      <h2>Build your treatment room</h2>
      <div class="tabs">
        <button
          v-for="r in setups"
          :key="r.label"
          :class="{ active: room.label === r.label }"
          @click="selectRoom(r)"
        >
          {{ r.label }}
        </button>
      </div>
      <p>{{ room.text }}</p>
      <button
        v-for="i in room.ids"
        :key="i"
        class="pick"
        :aria-pressed="selected.includes(i)"
        @click="choose(i)"
      >
        <Check v-if="selected.includes(i)" /><Plus v-else />{{ byId[i]!.name
        }}<strong>{{ money(byId[i]!.price) }}</strong>
      </button>
      <button class="cta" :disabled="!selected.length" @click="bundle">
        <ShoppingBag :size="18" />Add set · {{ money(total) }}
      </button>
    </div>
  </section>
</template>
