<script setup lang="ts">
import { Download, ArrowRight } from '@lucide/vue'
const paths = [
  {
    title: 'Opening a spa',
    image: 'studio',
    question: 'What will fit in the room?',
    intro:
      'Sketch the layout before choosing machines. Leave space for a stool, a cart and access on both sides of the bed.',
    tasks: [
      'Record the room size and narrowest doorway.',
      'Request dimensions with all attachments fitted.',
      'Confirm delivery access and installation requirements.',
      'List the staff who will need onboarding.',
    ],
    link: '/#planner',
    action: 'Plan your room',
  },
  {
    title: 'Adding a service',
    image: 'hero',
    question: 'Which model fits your workflow?',
    intro:
      'Compare two systems side by side. Include the time and supplies needed between appointments in your evaluation.',
    tasks: [
      'List the features you will use every week.',
      'Request an itemized list of included accessories.',
      'Compare ongoing supply and service costs.',
      'Ask who handles training and replacement parts.',
    ],
    link: '/shop',
    action: 'Compare equipment',
  },
  {
    title: 'Buying wholesale',
    image: 'body',
    question: 'What belongs in a supplier brief?',
    intro:
      'Use the same questions for every quote. Keep unit pricing, freight and customization costs on separate lines.',
    tasks: [
      'Specify the destination market and order volume.',
      'Ask about sample units and minimum order quantities.',
      'Request branding options and production timelines.',
      'Confirm documentation, spare parts and service coverage.',
    ],
    link: '/shop',
    action: 'Browse the catalog',
  },
]
const path = ref(paths[0]!)
const notes = ref('')
const file = computed(
  () =>
    'data:text/plain;charset=utf-8,' +
    encodeURIComponent(
      [
        'Aurevia | ' + path.value.title,
        path.value.question,
        path.value.intro,
        '',
        ...path.value.tasks.map((t) => '[ ] ' + t),
        '',
        'Notes:',
        notes.value,
      ].join('\n'),
    ),
)
</script>
<template>
  <section class="section guide" id="guide">
    <div class="eyebrow">Buying guides</div>
    <h2>Start with your next project</h2>
    <div class="tabs">
      <button
        v-for="g in paths"
        :key="g.title"
        :class="{ active: g.title === path.title }"
        @click="path = g"
      >
        {{ g.title }}
      </button>
    </div>
    <div class="guide-grid">
      <img
        :key="path.image"
        :src="'/' + path.image + '.webp'"
        alt=""
        loading="lazy"
      />
      <div>
        <h3>{{ path.question }}</h3>
        <p>{{ path.intro }}</p>
        <ol>
          <li v-for="task in path.tasks" :key="task">{{ task }}</li>
        </ol>
        <textarea
          v-model="notes"
          rows="2"
          aria-label="Project notes"
          placeholder="Add notes to your download…"
        ></textarea>
        <div class="heroactions">
          <a class="cta" :href="file" download="aurevia-checklist.txt"
            ><Download :size="17" />Download checklist</a
          ><NuxtLink :to="path.link"
            >{{ path.action }}<ArrowRight :size="16"
          /></NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
