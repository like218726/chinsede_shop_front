<script setup lang="ts">
import { products, collection, categories } from '~/catalog'
const route = useRoute()
const category = computed(() =>
  categories.find((c) => collection(c) === route.path),
)
const sort = ref('Featured')
const results = computed(() => {
  const items = products.filter(
    (p) => !category.value || p.category === category.value,
  )
  if (sort.value !== 'Featured')
    items.sort(
      (a, b) => (a.price - b.price) * (sort.value === 'Lowest price' ? 1 : -1),
    )
  return items
})
useHead({ title: () => (category.value || 'All Equipment') + ' | Aurevia' })
</script>
<template>
  <main class="section listing">
    <NuxtLink class="back" to="/">Home / Equipment</NuxtLink>
    <h1>{{ category || 'All Equipment' }}</h1>
    <div class="tabs">
      <NuxtLink to="/shop" :class="{ active: !category }">All</NuxtLink
      ><NuxtLink
        v-for="c in categories"
        :key="c"
        :class="{ active: c === category }"
        :to="collection(c)"
        >{{ c }}</NuxtLink
      >
    </div>
    <div class="heading">
      <span
        >{{ results.length }} {{ results.length === 1 ? 'item' : 'items' }} ·
        Compare up to 3</span
      ><select aria-label="Sort by" v-model="sort">
        <option>Featured</option>
        <option>Lowest price</option>
        <option>Highest price</option>
      </select>
    </div>
    <div class="grid">
      <ProductCard v-for="p in results" :key="p.slug" :p="p" />
    </div>
  </main>
</template>
