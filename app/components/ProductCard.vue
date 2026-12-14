<script setup lang="ts">
import { Heart, Plus, Check, Eye, GitCompareArrows } from '@lucide/vue'
import { useShop, type Product } from '~/catalog'
defineProps<{ p: Product }>()
const { money, saved, toggle, add, inspect, compare, compareItem } = useShop()
</script>
<template>
  <article class="item">
    <NuxtLink :to="'/products/' + p.slug"
      ><img loading="lazy" :src="p.image" :alt="p.name" /><small>{{
        p.category
      }}</small>
      <h3>{{ p.name }}</h3>
      <strong>{{ money(p.price) }}</strong></NuxtLink
    >
    <button
      class="like"
      :aria-label="'Save ' + p.name"
      :aria-pressed="saved.includes(p.slug)"
      @click="toggle(p.slug)"
    >
      <Heart />
    </button>
    <div class="item-tools">
      <button :aria-label="'Compare ' + p.name" @click="compareItem(p.slug)">
        <Check v-if="compare.includes(p.slug)" /><GitCompareArrows v-else />{{
          compare.includes(p.slug) ? 'Selected' : 'Compare'
        }}
      </button>
      <button :aria-label="'Preview ' + p.name" @click="inspect(p)">
        <Eye />Quick view
      </button>
    </div>
    <button class="quick" :aria-label="'Add ' + p.name" @click="add(p.slug)">
      <Plus />
    </button>
  </article>
</template>
