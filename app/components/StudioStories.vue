<script setup lang="ts">
import { ArrowRight, Play, Pause } from '@lucide/vue'
import { products, useShop, collection } from '~/catalog'
const { inspect } = useShop()
const paused = ref(false)
const stories = [
  [
    'Facial studio',
    'A compact workstation',
    'Keep the imaging station on the counter and reserve the floor for a rolling hydrofacial console.',
    'hero',
    'Facial Machines',
  ],
  [
    'Body studio',
    'Room for two applicators',
    'Use the space beside the bed for a mobile console. Leave enough clearance to open both side docks.',
    'body',
    'Body Sculpting',
  ],
  [
    'Hair removal',
    'Shared or dedicated space',
    'Consider a tabletop console if you share a room. A dedicated suite can accommodate a floor-standing platform.',
    'laser',
    'Hair Removal',
  ],
  [
    'Spa furniture',
    'Bring supplies within reach',
    'Organize towels and accessories on a rolling cart that can move between rooms.',
    'cart',
    'Spa Furniture',
  ],
] as const
</script>
<template>
  <section id="studios">
    <div class="kicker">Studio collections</div>
    <h2>Different rooms.<br />Different equipment needs.</h2>
    <div class="studio-lead">
      <img
        src="/studio.webp"
        loading="lazy"
        alt="Treatment bed and rolling console"
      />
      <div>
        <h3>Planning a full treatment room</h3>
        <p>
          Start with the bed and the space around it. Choose the machine that
          fits beside it, then decide where to keep towels and accessories.
        </p>
        <a href="#planner">Build a set <ArrowRight :size="16" /></a>
      </div>
      <div>
        <strong>03</strong>Room layouts<strong>12</strong>Catalog models
      </div>
    </div>
    <div class="stories">
      <NuxtLink
        v-for="[tag, title, desc, image, category] in stories"
        :key="tag"
        :to="collection(category)"
      >
        <img :src="'/' + image + '.webp'" alt="" loading="lazy" />
        <div>
          <small>{{ tag }}</small>
          <h3>{{ title }}</h3>
          <p>{{ desc }}</p>
          <span>Explore collection <ArrowRight :size="15" /></span>
        </div>
      </NuxtLink>
    </div>
  </section>
  <section class="centered scrolling" id="equipment">
    <div class="kicker">The equipment directory</div>
    <h2>Meet the full collection</h2>
    <p>Select any device to see its features and price.</p>
    <button class="outline" @click="paused = !paused">
      <Play v-if="paused" :size="14" /><Pause v-else :size="14" />{{
        paused ? 'Resume scrolling' : 'Pause scrolling'
      }}
    </button>
    <div class="belt" :class="{ stopped: paused }">
      <div
        v-for="row in [products.slice(0, 6), products.slice(6)]"
        :key="row[0]!.slug"
      >
        <div v-for="n in 3" :key="n" :aria-hidden="n !== 1">
          <button
            v-for="p in row"
            :key="p.slug"
            :tabindex="n === 1 ? 0 : -1"
            @click="inspect(p)"
          >
            <img :src="p.image" loading="lazy" alt="" />{{ p.name }}
          </button>
        </div>
      </div>
    </div>
  </section>
  <section class="feature intro">
    <div>
      <div class="kicker">Preparing your team</div>
      <h2>Make the most of your training session</h2>
      <p>
        Keep your model number, packing list and a few questions nearby. Ask
        your trainer to walk through each accessory supplied with your system.
      </p>
      <blockquote>
        Who will train new staff, and where will the team find the model
        documentation?
      </blockquote>
      <a href="#academy" class="outline"
        >Open training checklist <ArrowRight :size="16"
      /></a>
    </div>
    <img
      src="/desk.webp"
      loading="lazy"
      alt="Illustration of a consultation beside a facial console"
    />
  </section>
</template>
