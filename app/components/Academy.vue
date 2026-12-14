<script setup lang="ts">
import { ArrowRight, Minus, Plus } from '@lucide/vue'
import { products, services, useShop } from '~/catalog'
const { currency, money, inspect, change, panel } = useShop()
const models = products.filter(
  (p) =>
    !['Spa Furniture', 'Skin Analysis'].includes(p.category) &&
    p.slug !== 'mist-one' &&
    p.slug !== 'ray-panel',
)
const model = ref(models[0]!)
const sessions = ref(6),
  fee = ref(120)
const bundles = [
  ['Facial room', 'aqua-pro', 'iris-scan'],
  ['Body room', 'form-duo', 'contour-rf'],
  ['LED room', 'halo-led', 'cloud-bed'],
].map(([name, ...ids]) => {
  const items = products.filter((p) => ids.includes(p.slug))
  return {
    name,
    items,
    names: items.map((p) => p.name).join(' + '),
    cost: items.reduce((n, p) => n + p.price, 0),
  }
})
function addPair(items: typeof products) {
  items.forEach((p) => change(p.slug, 1))
  panel.value = 'Shopping Bag'
}
const open = ref(0)
const faqs = [
  [
    'How can I compare two machines?',
    'Choose Compare on each product card, then open Compare in the header. You can review three models together, including their format, price and features.',
  ],
  [
    'Can I request a quote for a studio setup?',
    'Add your selection to the bag and download a list for your supplier. The download does not place an order or send an inquiry.',
  ],
  ...services
    .slice(0, 4)
    .map((s, i) => [
      [
        'Where do you ship for free?',
        'What does the warranty cover?',
        'Is training included?',
        'How do I prepare for a support request?',
      ][i]!,
      s[2],
    ]),
]
</script>
<template>
  <section class="centered" id="numbers">
    <div class="kicker">Example studio budgets</div>
    <h2>What goes into <em>a room setup?</em></h2>
    <p>Compare the cost of each equipment pair at current catalog prices.</p>
    <div class="budgets">
      <div v-for="pair in bundles" :key="pair.name">
        <strong>{{ money(pair.cost) }}</strong>
        <h3>{{ pair.name }}</h3>
        <p>{{ pair.names }}</p>
        <button @click="addPair(pair.items)">
          Add both to bag <ArrowRight :size="16" />
        </button>
      </div>
    </div>
  </section>
  <BuyingGuide />
  <section class="centered" id="calculator">
    <div class="kicker">Build a projection</div>
    <h2>Estimate your monthly revenue</h2>
    <p>Choose a model and adjust the number and price of appointments.</p>
    <div class="models">
      <button
        v-for="p in models"
        :key="p.slug"
        :aria-pressed="p.slug === model.slug"
        @click="model = p"
      >
        {{ p.name }}
      </button>
    </div>
    <div class="calc-body">
      <div>
        <h3>{{ model.name }}</h3>
        <button @click="inspect(model)">
          {{ money(model.price) }} · View equipment <ArrowRight :size="16" />
        </button>
        <div class="sliders">
          <label
            >Sessions per week <b>{{ sessions }}</b><input
              type="range"
              v-model.number="sessions"
              min="1"
              max="40"
          /></label>
          <label
            >Price per session <b>{{ money(fee) }}</b><input
              type="range"
              v-model.number="fee"
              min="20"
              max="500"
              step="5"
          /></label>
        </div>
      </div>
      <img :src="model.image" :alt="model.name" loading="lazy" />
    </div>
    <div class="estimate">
      <div>
        <span>Four-week gross revenue</span>
        <h2>{{ money(sessions * fee * 4) }}</h2>
      </div>
      <p>
        {{ Math.ceil(model.price / fee) }} sessions to match the equipment
        price, before costs.
      </p>
    </div>
    <small
      >Illustration in {{ currency }}. Excludes costs, taxes and downtime.
      Actual bookings and revenue vary.</small
    >
  </section>
  <section id="faq" class="section">
    <h2>Frequently asked questions</h2>
    <div>
      <div v-for="(f, i) in faqs" :key="i">
        <button :aria-expanded="open === i" @click="open = open === i ? -1 : i">
          {{ f[0] }}<Minus v-if="open === i" /><Plus v-else />
        </button>
        <p v-if="open === i">{{ f[1] }}</p>
      </div>
    </div>
  </section>
</template>
