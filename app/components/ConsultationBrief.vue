<script setup lang="ts">
import { Download } from '@lucide/vue'
import { products } from '~/catalog'
const model = ref('Help me choose')
const goal = ref('Equipment comparison')
const notes = ref('')
const brief = computed(
  () =>
    'data:text/plain;charset=utf-8,' +
    encodeURIComponent(
      [
        'Aurevia • Consultation request',
        goal.value,
        model.value,
        notes.value,
        'Please confirm availability, pricing and demo times.',
      ].join('\n'),
    ),
)
</script>
<template>
  <p>
    Prepare a brief for your equipment consultation. Save it to share with a
    supplier. This form does not send a message or book an appointment.
  </p>
  <label
    >What would you like to discuss?<select v-model="goal">
      <option>Equipment comparison</option>
      <option>Virtual demonstration</option>
      <option>Training and support</option>
      <option>Wholesale pricing</option>
    </select></label
  >
  <label
    >Equipment<select v-model="model">
      <option>Help me choose</option>
      <option v-for="p in products" :key="p.slug">{{ p.name }}</option>
    </select></label
  >
  <label
    >Questions and preferred times<textarea
      rows="5"
      v-model="notes"
      placeholder="Include your time zone and room requirements"
    ></textarea>
  </label>
  <a :href="brief" class="cta" download="Aurevia-consultation.txt"
    >Download brief <Download :size="18"
  /></a>
</template>
