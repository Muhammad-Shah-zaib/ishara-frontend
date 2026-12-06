<script setup lang="ts">
import { TEAM } from '../../constants/aboutContent'
</script>

<!-- Everyone on the project as stacked cards beside the About hero text, in the order of data/team.json. -->
<template>
  <ul class="flex flex-col gap-4" aria-label="The team">
    <li
      v-for="member in TEAM"
      :key="member.name"
      :class="member.supervisor ? 'border-primary bg-primary text-on-primary' : 'border-outline bg-surface-card'"
      class="flex items-center gap-5 rounded-card border p-6"
    >
      <span
        :class="member.supervisor ? 'bg-white text-primary-dark' : 'bg-primary text-white'"
        class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-ui"
        aria-hidden="true"
      >
        {{ member.initials }}
      </span>
      <div class="min-w-0">
        <h3 class="text-box-title">{{ member.name }}</h3>
        <p
          v-if="member.role"
          :class="member.supervisor ? 'text-white/80' : 'text-ink-muted'"
          class="mt-1 text-body"
        >
          {{ member.role }}
        </p>
        <p v-if="member.links?.length" class="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          <a
            v-for="profile in member.links"
            :key="profile.href"
            :href="profile.href"
            class="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ profile.label }}
          </a>
        </p>
      </div>
    </li>
  </ul>
</template>
