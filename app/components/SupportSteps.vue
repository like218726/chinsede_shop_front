<script setup lang="ts">
import { ArrowRight, ArrowLeft, ClipboardCheck } from '@lucide/vue'
const lessons = [
  [
    'Planning your delivery',
    'Measure the narrowest doorway, lift entrance and turning space along the delivery route. Ask for the packed dimensions before booking delivery.',
    'Check room access',
    'Confirm outlet location and floor space',
    'Plan where to store the packaging',
  ],
  [
    'Getting ready for training',
    'Bring your model number, accessory list and manufacturer documentation to onboarding. Arrange separate training for each staff member who will use the equipment.',
    'Match the serial number to your records',
    'Check accessories against the packing list',
    'List questions for the trainer',
  ],
  [
    'Organizing aftercare',
    'Keep a shared record of the purchase, warranty period and service history for each machine. Use the manufacturer’s schedule to plan maintenance.',
    'Save your invoice and warranty',
    'Record the service contact',
    'Set a reminder for the next service',
  ],
] as const
const lesson = ref<number>(0)
const done = ref<string[]>([])
</script>
<template>
  <section id="academy" class="support centered">
    <div class="kicker">Aurevia Academy</div>
    <h2>One checklist for <em>every stage</em> of your order.</h2>
    <p>
      Prepare for delivery, organize training and keep your service information
      together.
    </p>
    <div class="learning">
      <div>
        <button
          v-for="(l, i) in lessons"
          :key="i"
          :class="{ current: i === lesson }"
          @click="lesson = i"
        >
          {{ l[0] }}
        </button>
      </div>
      <div>
        <ClipboardCheck />
        <h3>{{ lessons[lesson]![0] }}</h3>
        <p>{{ lessons[lesson]![1] }}</p>
        <label v-for="task in lessons[lesson]!.slice(2)" :key="task"
          ><input type="checkbox" v-model="done" :value="task" />{{
            task
          }}</label
        >
        <small>{{ done.length }} of 9 tasks complete</small
        ><progress :value="done.length" max="9" />
        <div class="stepbuttons">
          <button class="outline" @click="lesson = (lesson + 2) % 3">
            <ArrowLeft :size="15" />Previous</button
          ><button class="cta" @click="lesson = (lesson + 1) % 3">
            Next <ArrowRight :size="15" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
