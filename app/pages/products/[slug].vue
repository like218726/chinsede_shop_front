<script setup lang="ts">
import { Heart, ArrowLeft, ShoppingBag } from '@lucide/vue'
import { products, useShop, services } from '~/catalog'
const { money, saved, toggle, add, compare, compareItem } = useShop()
const slug = useRoute().params.slug
const p = products.find((x) => x.slug === slug)
if (!p)
  throw createError({ statusCode: 404, statusMessage: 'Equipment not found' })
useSeoMeta({ title: p.name + ' | Aurevia', description: p.description })
</script>
<template>
  <main v-if="p" class="section">
    <NuxtLink class="back" to="/shop"
      ><ArrowLeft :size="16" /> All equipment</NuxtLink
    >
    <div class="detail">
      <div class="product-media">
        <img :src="p.image" :alt="p.name" />
      </div>
      <section>
        <div class="eyebrow">{{ p.category }}</div>
        <h1>{{ p.name }}</h1>
        <h3>{{ money(p.price) }}</h3>
        <small>{{ p.sku }} · {{ p.format }}</small>
        <p>{{ p.description }}</p>
        <div class="actions">
          <button class="cta" @click="add(p.slug)">
            Add to Bag <ShoppingBag :size="19" /></button
          ><button
            aria-label="Save product"
            :aria-pressed="saved.includes(p.slug)"
            @click="toggle(p.slug)"
          >
            <Heart />
          </button>
        </div>
        <button @click="compareItem(p.slug)">
          {{
            compare.includes(p.slug)
              ? 'Remove from comparison'
              : '+ Compare equipment'
          }}
        </button>
        <details v-for="s in services.slice(0, 4)" :key="s[0]">
          <summary>{{ s[0] }}</summary>
          <p>{{ s[2] }}</p>
        </details>
      </section>
    </div>
    <ProductRail
      title="You may also like"
      :items="
        products
          .filter((item) => item.slug !== p.slug)
          .sort(
            (a, b) =>
              Number(b.category === p.category) -
              Number(a.category === p.category),
          )
          .slice(0, 6)
      "
    />
  </main>
</template>
