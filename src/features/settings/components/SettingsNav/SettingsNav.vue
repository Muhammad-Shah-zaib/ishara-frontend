<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { RouterLink } from 'vue-router'
import { SETTINGS_SECTIONS, type SettingsSection } from '../../constants/sections'

defineProps<{ active: SettingsSection }>()
</script>

<!-- The list of settings sections: the sidebar on wider screens, and the drawer on phones. -->
<template>
  <nav aria-label="Settings">
    <ul class="flex flex-col gap-1">
      <li v-for="item in SETTINGS_SECTIONS" :key="item.id">
        <RouterLink
          :to="`/settings/${item.id}`"
          :aria-current="item.id === active ? 'page' : undefined"
          :class="item.id === active ? 'bg-tint font-medium text-ink' : 'text-ink-muted hover:bg-surface-card hover:text-ink'"
          class="flex min-h-[44px] items-center gap-3 rounded-control px-3 text-ui transition-colors"
        >
          <Icon :icon="item.icon" class="size-5 shrink-0" aria-hidden="true" />
          {{ item.label }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>
