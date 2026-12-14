<script setup lang="ts">
import {
  Globe,
  ChevronDown,
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Minus,
  Plus,
  ArrowRight,
  ArrowUp,
  GitCompareArrows,
} from '@lucide/vue'
import {
  categories,
  collection,
  products,
  useShop,
  services,
  currencies,
} from '~/catalog'
const {
  panel,
  cart,
  saved,
  money,
  change,
  currency,
  toggle,
  compare,
  compareItem,
  preview,
  add,
} = useShop()
const selected = computed(() =>
  products.filter((p) => compare.value.includes(p.slug)),
)
const scrolled = ref(false)
function scrollCheck() {
  scrolled.value = window.scrollY > 500
}
onMounted(() => {
  scrollCheck()
  window.addEventListener('scroll', scrollCheck, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', scrollCheck))
function topPage() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
const query = ref(''),
  drop = ref('')
const drawer = ref<HTMLDialogElement>()
const count = computed(() =>
  Object.values(cart.value).reduce((a, b) => a + b, 0),
)
const total = computed(() =>
  products.reduce((sum, p) => sum + (cart.value[p.slug] || 0) * p.price, 0),
)
const service = computed(() => services.find((s) => s[0] === panel.value))
const list = computed(() =>
  products.filter((p) =>
    panel.value === 'Shopping Bag'
      ? cart.value[p.slug]
      : panel.value === 'Wishlist'
        ? saved.value.includes(p.slug)
        : (p.name + ' ' + p.category)
            .toLowerCase()
            .includes(query.value.trim().toLowerCase()),
  ),
)
const quote = computed(
  () =>
    'data:text/plain;charset=utf-8,' +
    encodeURIComponent(
      [
        'Aurevia | Equipment inquiry',
        ...list.value.map(
          (p) => p.name + ' x ' + cart.value[p.slug] + ' @ ' + money(p.price),
        ),
        'Estimated subtotal: ' + currency.value + ' ' + money(total.value),
        'Please confirm pricing, availability and delivery.',
      ].join('\n'),
    ),
)
watch(panel, async (val) => {
  drop.value = ''
  query.value = ''
  await nextTick()
  if (val) drawer.value?.showModal()
  else drawer.value?.close()
  if (val === 'Search') drawer.value?.querySelector('input')?.focus()
})
function close() {
  drop.value = ''
  panel.value = ''
}
onMounted(() => {
  try {
    const data = JSON.parse(localStorage.getItem('aurevia') || 'null')
    if (data) {
      cart.value = data.cart
      saved.value = data.saved
      currency.value = data.currency
    }
  } catch {}
  watch(
    [cart, saved, currency],
    () => {
      try {
        localStorage.setItem(
          'aurevia',
          JSON.stringify({
            cart: cart.value,
            saved: saved.value,
            currency: currency.value,
          }),
        )
      } catch {}
    },
    { deep: true },
  )
})
const groups = [
  {
    name: 'Shop Devices',
    links: [
      ['All equipment', '/shop'],
      ['Best sellers', '/#best'],
      ...categories.map((c) => [c, collection(c)]),
    ],
  },
  {
    name: 'Planning',
    links: [
      ['Studio planner', '/#planner'],
      ['Revenue calculator', '/#calculator'],
      ['Buying guides', '/#guide'],
    ],
  },
  {
    name: 'Why Aurevia',
    links: [
      ['Included services', '/#included'],
      ['Our support', '/#academy'],
      ['Studio collections', '/#studios'],
    ],
  },
  {
    name: 'Videos',
    links: [
      ['Studio films', '/#films'],
      ['Video library', '/videos'],
    ],
  },
  {
    name: 'Resources',
    links: [
      ['Training', '/#academy'],
      ['Buying guides', '/#guide'],
      ['FAQs', '/#faq'],
    ],
  },
  {
    name: 'Contact',
    links: [
      ['Consultation', '/#consult'],
      ['Service options', '/#included'],
    ],
  },
]
function removeComparison(slug: string) {
  compareItem(slug)
  if (!compare.value.length) close()
}
</script>
<template>
  <div @click="drop = ''" @keydown.esc="close">
    <div class="bar">
      <NuxtLink to="/#best"
        >Holiday Collection · Training included with every machine
        <ArrowRight :size="16"
      /></NuxtLink>
    </div>
    <div class="mast" @mouseleave="drop = ''">
      <header>
        <button class="mobile" aria-label="Open menu" @click="panel = 'Menu'">
          <Menu />
        </button>
        <NuxtLink class="brand" to="/" @mouseenter="drop = ''"
          ><img src="/mark.svg" alt="" />AUREVIA</NuxtLink
        >
        <nav
          @focusout="
            !($event.currentTarget as HTMLElement).contains(
              $event.relatedTarget as Node,
            ) && (drop = '')
          "
        >
          <div
            v-for="g in groups"
            :key="g.name"
            @mouseenter="drop = g.name"
            class="navgroup"
          >
            <button
              @click.stop="drop = g.name"
              :aria-expanded="drop === g.name"
            >
              {{ g.name }}<ChevronDown :size="13" />
            </button>
            <div v-if="drop === g.name" class="mega">
              <NuxtLink v-for="link in g.links" :key="link[1]" :to="link[1]!">{{
                link[0]
              }}</NuxtLink>
            </div>
          </div>
        </nav>
        <div class="tools" @mouseenter="drop = ''">
          <button aria-label="Search" @click="panel = 'Search'">
            <Search />
          </button>
          <button
            v-if="compare.length"
            class="comparebtn"
            :aria-label="'Compare (' + compare.length + '/3)'"
            @click="panel = 'Compare equipment'"
          >
            <GitCompareArrows /><b>{{ compare.length }}</b>
          </button>
          <button aria-label="Wishlist" @click="panel = 'Wishlist'">
            <Heart /><b v-if="saved.length">{{ saved.length }}</b>
          </button>
          <button aria-label="Shopping bag" @click="panel = 'Shopping Bag'">
            <ShoppingBag /><b>{{ count }}</b>
          </button>
          <button class="cta consult-btn" @click="panel = 'Consultation'">
            Plan a Consultation
          </button>
        </div>
      </header>
    </div>
    <NuxtPage /><FilmDialog />
    <footer>
      <div>
        <NuxtLink class="brand" to="/"
          ><img src="/mark.svg" alt="" />AUREVIA</NuxtLink
        >
        <p>
          Professional beauty equipment for independent studios, spas and
          clinics.
        </p>
        <button @click="panel = 'About Aurevia'">
          Our story <ArrowRight :size="16" />
        </button>
      </div>
      <div>
        <strong>Shop</strong
        ><NuxtLink v-for="c in categories" :key="c" :to="collection(c)">{{
          c
        }}</NuxtLink>
      </div>
      <div>
        <strong>Resources</strong><NuxtLink to="/videos">Video library</NuxtLink
        ><NuxtLink to="/#academy">Training academy</NuxtLink
        ><NuxtLink to="/#planner">Studio planner</NuxtLink
        ><NuxtLink to="/#calculator">Revenue calculator</NuxtLink
        ><NuxtLink to="/#guide">Buying guides</NuxtLink
        ><NuxtLink to="/#faq">FAQs</NuxtLink>
      </div>
      <div>
        <strong>Customer care</strong
        ><button
          v-for="s in services.slice(0, 4)"
          :key="s[0]"
          @click="panel = s[0]"
        >
          {{ s[0] }}
        </button>
      </div>
      <div>
        <strong>Preferences</strong
        ><label class="currency"
          ><Globe :size="16" /><select v-model="currency" aria-label="Currency">
            <option v-for="(_, code) in currencies" :key="code">
              {{ code }}
            </option>
          </select></label
        ><button @click="panel = 'Consultation'">Consultation</button
        ><button @click="panel = 'Wishlist'">Wishlist</button
        ><button @click="panel = 'Shopping Bag'">Shopping bag</button>
      </div>
    </footer>
    <button
      v-if="scrolled"
      class="totop"
      aria-label="Back to top"
      @click="topPage"
    >
      <ArrowUp />
    </button>
    <dialog
      ref="drawer"
      :class="{ wide: panel === 'Compare equipment' }"
      @cancel="close"
      @click.self="close"
      :aria-label="panel"
    >
      <section>
        <div class="heading">
          <h2>{{ panel }}</h2>
          <button aria-label="Close" @click="close"><X /></button>
        </div>
        <div class="menu" v-if="panel === 'Menu'" @click="drop = ''">
          <button @click="panel = 'Consultation'">Plan a Consultation</button>
          <NuxtLink to="/shop" @click="close">Shop Equipment</NuxtLink
          ><NuxtLink to="/#best" @click="close">Best Sellers</NuxtLink>
          <NuxtLink
            v-for="c in categories"
            :key="c"
            @click="close"
            :to="collection(c)"
            >{{ c }}</NuxtLink
          >
          <NuxtLink to="/videos" @click="close">Video library</NuxtLink>
          <NuxtLink
            v-for="id in ['planner', 'academy', 'calculator', 'guide', 'faq']"
            :key="id"
            @click="close"
            :to="'/#' + id"
            style="text-transform: capitalize"
            >{{ id }}</NuxtLink
          >
          <button v-for="s in services" :key="s[0]" @click="panel = s[0]">
            {{ s[0] }}
          </button>
        </div>
        <div class="brief" v-else-if="panel === 'Consultation'">
          <ConsultationBrief />
        </div>
        <div class="preview" v-else-if="panel === 'Quick view' && preview">
          <img :src="preview.image" :alt="preview.name" />
          <h3>{{ preview.name }} · {{ money(preview.price) }}</h3>
          <p>{{ preview.description }}</p>
          <button class="cta" @click="add(preview.slug)">
            Add to Bag <ShoppingBag />
          </button>
          <NuxtLink @click="close" :to="'/products/' + preview.slug"
            >View full details <ArrowRight :size="16"
          /></NuxtLink>
        </div>
        <template v-else-if="panel === 'Compare equipment'">
          <p>
            Choose up to three machines. Remove a selection to make space for
            another.
          </p>
          <div class="comparelist">
            <div v-for="p in selected" :key="p.slug">
              <button @click="removeComparison(p.slug)">
                <X :size="16" />Remove
              </button>
              <NuxtLink :to="'/products/' + p.slug" @click="close"
                ><img :src="p.image" alt="" />{{ p.name }}</NuxtLink
              >
              <strong>{{ money(p.price) }}</strong>
              <p>{{ p.category }}</p>
              <strong>{{ p.format }}</strong>
              <p>{{ p.description }}</p>
              <button class="cta" @click="add(p.slug)">Add to Bag</button>
            </div>
          </div>
        </template>
        <template v-else-if="service"
          ><p>{{ service[2] }}</p></template
        >
        <template v-else>
          <input
            v-if="panel === 'Search'"
            v-model="query"
            placeholder="Search equipment"
            aria-label="Search equipment"
          />
          <div v-for="p in list" :key="p.slug" class="row">
            <NuxtLink @click="close" :to="'/products/' + p.slug"
              ><img :src="p.image" alt="" /><span
                >{{ p.name }}<small>{{ money(p.price) }}</small></span
              ></NuxtLink
            >
            <div v-if="panel === 'Shopping Bag'" class="qty">
              <button aria-label="Decrease" @click="change(p.slug, -1)">
                <Minus /></button
              >{{ cart[p.slug]
              }}<button aria-label="Increase" @click="change(p.slug, 1)">
                <Plus />
              </button>
            </div>
            <button
              v-else
              aria-label="Save"
              :aria-pressed="saved.includes(p.slug)"
              @click="toggle(p.slug)"
            >
              <Heart />
            </button>
          </div>
          <p v-if="!list.length">
            {{
              panel === 'Search'
                ? 'No matching equipment. Try another search.'
                : panel === 'Wishlist'
                  ? 'No equipment saved yet.'
                  : 'Your shopping bag is empty.'
            }}
          </p>
          <template v-if="panel === 'Shopping Bag' && count">
            <h3>Subtotal · {{ currency }} {{ money(total) }}</h3>
            <a class="cta" :href="quote" download="Aurevia-inquiry.txt"
              >Download inquiry <ArrowRight
            /></a>
            <small>Save this list for a quote. No order has been placed.</small>
          </template>
        </template>
        <NuxtLink v-if="panel !== 'Menu'" to="/shop" class="back" @click="close"
          >Shop Equipment <ArrowRight :size="16"
        /></NuxtLink>
      </section>
    </dialog>
  </div>
</template>
