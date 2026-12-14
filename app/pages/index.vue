<script setup lang="ts">
import {
  ArrowRight,
  Play,
  PhoneCall,
  ShieldCheck,
  GraduationCap,
  Truck,
  Headphones,
  ClipboardList,
  Calculator,
  LayoutGrid,
  Film,
} from '@lucide/vue'
import { products, useShop, services } from '~/catalog'
import { films, useFilm } from '~/films'
const { panel, money } = useShop()
const active = useFilm()
const benefits = [
  [GraduationCap, 'Professional training', '#academy'],
  [LayoutGrid, 'Room planning', '#planner'],
  [Truck, 'US shipping', ''],
  [Headphones, 'Technical support', ''],
  [ShieldCheck, 'Two-year warranty', ''],
  [ClipboardList, 'Purchasing checklists', '#guide'],
  [Film, 'Studio video library', '/videos'],
  [Calculator, 'Revenue estimates', '#calculator'],
] as const
function benefit(i: number) {
  const href = benefits[i]![2]
  if (href) navigateTo('/' + (href.startsWith('/') ? href.slice(1) : href))
  else panel.value = services[i === 2 ? 0 : i === 3 ? 3 : 1]![0]
}
useSeoMeta({
  description:
    'Explore Aurevia professional beauty equipment, compare studio setups and plan your equipment consultation.',
})
</script>
<template>
  <main class="store">
    <section class="campaign">
      <div>
        <div class="kicker">Professional beauty equipment</div>
        <h1>Aesthetic devices for your studio, backed by expert support</h1>
        <ul>
          <li>
            <b>Facial care.</b> From skin analysis to hydrofacial systems.
          </li>
          <li><b>Body sculpting.</b> Choose tabletop or mobile equipment.</li>
          <li>
            <b>Online training.</b> Help for your team with every machine.
          </li>
          <li><b>Two-year warranty.</b> Coverage for manufacturing defects.</li>
          <li>
            <b>Free shipping.</b> Standard delivery across the contiguous US.
          </li>
        </ul>
        <div class="campaign-links">
          <a class="cta" href="#best">Shop Holiday Collection</a
          ><button class="outline" @click="active = films[0]!">
            <Play :size="15" />Watch video
          </button>
        </div>
      </div>
      <a href="#best"
        ><img
          src="/holiday-olive.webp"
          alt="Aurevia holiday collection with three salon devices"
          fetchpriority="high"
      /></a>
    </section>
    <section id="best" class="centered">
      <h2>Explore Our Best Sellers</h2>
      <p>
        Find the right equipment for your treatment room.<br /><i
          >Training and a two-year warranty included.</i
        >
      </p>
      <div class="collection">
        <NuxtLink
          v-for="p in products"
          :key="p.slug"
          :to="'/products/' + p.slug"
        >
          <div>
            <img :src="p.image" :alt="p.name" loading="lazy" /><strong>{{
              money(p.price)
            }}</strong>
          </div>
          <h3>{{ p.name }}</h3>
          <span class="cta">View Details</span></NuxtLink
        >
      </div>
      <NuxtLink class="outline" to="/shop"
        >View all equipment <ArrowRight :size="16"
      /></NuxtLink>
    </section>
    <section id="included" class="centered">
      <div class="kicker">Included with your equipment</div>
      <h2>From your first order to <em>daily care.</em></h2>
      <p>Choose a resource to see what comes with your setup.</p>
      <div class="perks">
        <button
          v-for="([icon, label], i) in benefits"
          :key="label"
          @click="benefit(i)"
        >
          <component :is="icon" />{{ label }}<ArrowRight :size="16" />
        </button>
      </div>
    </section>
    <section id="films">
      <StudioFilm id="cleanse">
        <div class="overlay">
          <div class="kicker">Inside the treatment room</div>
          <h2>See the details behind facial care.</h2>
          <p>
            Watch real studio footage, from handheld tools to an LED canopy.
          </p>
          <NuxtLink class="outline" to="/videos"
            >All studio videos <ArrowRight :size="16"
          /></NuxtLink>
        </div>
      </StudioFilm>
      <div class="callout">
        <PhoneCall />
        <div>
          <div class="kicker">Equipment consultation</div>
          <h3>Which machine fits your practice?</h3>
          <p>
            Prepare your questions about space, training and pricing for a demo.
          </p>
        </div>
        <button class="outline" @click="panel = 'Consultation'">
          Plan a consultation <ArrowRight :size="16" />
        </button>
      </div>
    </section>
    <section class="feature">
      <StudioFilm id="wand" />
      <div>
        <div class="kicker">Studio focus · Facial care</div>
        <h2>A closer look at a facial workstation</h2>
        <p>
          Look at how the practitioner holds the glass wand. When you compare
          systems, consider where the handpieces sit and how the cables reach
          the bed.
        </p>
        <p>
          For a compact room, compare a mobile steamer with a console that
          stores several tools together.
        </p>
        <div class="fact">
          <b>3 systems</b><small>Facial equipment and skin analysis</small>
        </div>
        <NuxtLink class="outline" to="/shop/facial-machines"
          >Explore facial care <ArrowRight :size="16"
        /></NuxtLink>
      </div>
    </section>
    <SupportSteps />
    <StudioStories />
    <StudioPlanner />
    <section class="feature">
      <StudioFilm id="light" />
      <div>
        <div class="kicker">Studio focus · LED equipment</div>
        <h2>Canopy or floor stand?</h2>
        <p>
          A tabletop arch sits over the treatment bed. A freestanding panel
          rolls into position and needs a clear path beside it.
        </p>
        <p>
          Measure your available space, then compare both designs before
          planning the room.
        </p>
        <NuxtLink class="outline" to="/shop/led-therapy"
          >Compare LED systems <ArrowRight :size="16"
        /></NuxtLink>
        <small
          >Studio footage by Mixkit. Devices shown may differ from catalog
          models.</small
        >
      </div>
    </section>
    <Academy />
    <section id="consult" class="centered">
      <div class="kicker">Equipment consultation</div>
      <h2>Ready to plan <em>your studio?</em></h2>
      <p>
        Bring your shortlist, room measurements and questions together in a
        downloadable brief.
      </p>
      <div class="service-tags">
        <span v-for="s in services.slice(0, 4)" :key="s[0]">{{ s[0] }}</span>
      </div>
      <button class="cta" @click="panel = 'Consultation'">
        Prepare a consultation
      </button>
    </section>
  </main>
</template>
