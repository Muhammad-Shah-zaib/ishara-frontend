<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { ref, useId } from 'vue'

export interface AccordionItem {
  title: string
  content: string
}

defineProps<{ items: AccordionItem[] }>()

// One panel open at a time: opening one closes the others.
const openIndex = ref<number | null>(null)
const id = useId()

function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<!--
  Panels open and close smoothly: the panel's grid row goes from 0fr to 1fr, so its height animates
  without measuring. A closed panel is inert, so its text is neither focusable nor read out.
-->
<template>
  <div class="border-t border-outline">
    <div v-for="(item, index) in items" :key="item.title" class="border-b border-outline">
      <h3>
        <button
          :id="`${id}-button-${index}`"
          type="button"
          class="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left text-box-title"
          :aria-expanded="openIndex === index"
          :aria-controls="`${id}-panel-${index}`"
          @click="toggle(index)"
        >
          {{ item.title }}
          <Icon
            icon="mdi:plus"
            :class="openIndex === index ? 'rotate-45' : ''"
            class="size-6 shrink-0 text-ink-muted transition-transform duration-300"
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        :id="`${id}-panel-${index}`"
        role="region"
        :aria-labelledby="`${id}-button-${index}`"
        :inert="openIndex !== index || undefined"
        :class="openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
        class="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
      >
        <div class="overflow-hidden">
          <p class="max-w-[60ch] pb-6 text-body text-ink-muted">{{ item.content }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
