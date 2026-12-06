<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseDrawer from '@/core/components/BaseDrawer/BaseDrawer.vue'
import AccountDetails from '../../components/AccountDetails/AccountDetails.vue'
import ChangePasswordForm from '../../components/ChangePasswordForm/ChangePasswordForm.vue'
import SettingsNav from '../../components/SettingsNav/SettingsNav.vue'
import { SETTINGS_SECTIONS, type SettingsSection } from '../../constants/sections'

/**
 * Settings: the chosen section beside a sidebar. On phones the sidebar lives in a drawer,
 * opened by the menu button next to the title. The section comes from the path.
 */
const route = useRoute()
const section = computed(() => route.params.section as SettingsSection)
const sectionLabel = computed(() => SETTINGS_SECTIONS.find((item) => item.id === section.value)?.label)

const menuOpen = ref(false)
// Picking a section in the drawer changes the route: close the drawer then.
watch(section, () => (menuOpen.value = false))
</script>

<template>
  <section class="container-page pb-12 pt-6 sm:pb-16">
    <!-- Narrow and left-aligned under the logo: settings has little content. -->
    <div class="max-w-[760px]">
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="btn-icon md:hidden"
          aria-label="Open settings menu"
          :aria-expanded="menuOpen"
          @click="menuOpen = true"
        >
          <Icon icon="mdi:menu" class="size-5" aria-hidden="true" />
        </button>
        <h1 class="text-item-title">Settings</h1>
        <span class="text-ui text-ink-muted md:hidden" aria-hidden="true">/ {{ sectionLabel }}</span>
      </div>

      <div class="mt-5 grid gap-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8">
        <SettingsNav :active="section" class="hidden md:block" />
        <div class="min-w-0">
          <AccountDetails v-if="section === 'account'" />
          <ChangePasswordForm v-else />
        </div>
      </div>
    </div>

    <BaseDrawer :open="menuOpen" title="Settings" @close="menuOpen = false">
      <SettingsNav :active="section" />
    </BaseDrawer>
  </section>
</template>
