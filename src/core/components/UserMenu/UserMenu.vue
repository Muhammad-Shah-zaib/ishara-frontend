<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import ConfirmDialog from '@/core/components/ConfirmDialog/ConfirmDialog.vue'
import { useSessionStore } from '@/core/stores/sessionStore'

/** The logged-in user's button on the right of the header, with a dropdown holding Settings and Log out. */
const session = useSessionStore()
const router = useRouter()

const menuId = useId()
const root = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const menu = ref<HTMLElement>()

const open = ref(false)
const confirming = ref(false)
const loggingOut = ref(false)

const name = computed(() => session.user?.profile.display_name || session.user?.email || '')
const initial = computed(() => name.value.charAt(0).toUpperCase())

async function toggle() {
  open.value = !open.value
  if (open.value) {
    await nextTick()
    menuItems()[0]?.focus()
  }
}

const menuItems = () => [...(menu.value?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])]

/** Arrow keys move between the menu items, wrapping around. */
function moveFocus(step: 1 | -1) {
  const items = menuItems()
  const current = items.indexOf(document.activeElement as HTMLElement)
  items[(current + step + items.length) % items.length]?.focus()
}

function close() {
  if (!open.value) return
  open.value = false
  trigger.value?.focus()
}

function onDocumentClick(event: MouseEvent) {
  if (!root.value?.contains(event.target as Node)) open.value = false
}

onMounted(() => document.addEventListener('click', onDocumentClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick))

function askToLogOut() {
  open.value = false
  confirming.value = true
}

async function logOut() {
  loggingOut.value = true
  // The store clears the user even if the request fails, so we can leave either way.
  await session.logout().catch(() => undefined)
  loggingOut.value = false
  confirming.value = false
  await router.push('/home')
}
</script>

<template>
  <div ref="root" class="relative" @keydown.esc="close">
    <button
      ref="trigger"
      type="button"
      data-test="user-menu-trigger"
      class="flex min-h-11 cursor-pointer items-center gap-2 rounded-control px-1.5 hover:bg-tint"
      aria-haspopup="menu"
      :aria-expanded="open"
      :aria-controls="menuId"
      @click="toggle"
    >
      <span
        aria-hidden="true"
        class="flex size-8 items-center justify-center rounded-chip bg-primary text-ui text-on-primary"
        >{{ initial }}</span
      >
      <span class="text-ui hidden max-w-40 truncate sm:inline">{{ name }}</span>
      <span class="sr-only sm:hidden">Account menu for {{ name }}</span>
      <Icon
        icon="mdi:chevron-down"
        class="size-5 text-ink-muted transition-transform"
        :class="{ 'rotate-180': open }"
        aria-hidden="true"
      />
    </button>

    <div
      v-if="open"
      :id="menuId"
      ref="menu"
      role="menu"
      :aria-label="`Account menu for ${name}`"
      class="card absolute right-0 top-full z-40 mt-2 w-64 p-2"
      @keydown.down.prevent="moveFocus(1)"
      @keydown.up.prevent="moveFocus(-1)"
    >
      <div class="border-b border-outline px-3 pb-3 pt-2">
        <p class="text-ui truncate">{{ name }}</p>
        <p class="text-small truncate text-ink-muted">{{ session.user?.email }}</p>
      </div>
      <RouterLink
        to="/settings"
        role="menuitem"
        data-test="user-menu-settings"
        class="text-ui mt-2 flex min-h-11 w-full items-center gap-3 rounded-control px-3 hover:bg-tint"
        @click="open = false"
      >
        <Icon icon="mdi:cog-outline" class="size-5 text-ink-muted" aria-hidden="true" />
        Settings
      </RouterLink>
      <button
        type="button"
        role="menuitem"
        data-test="user-menu-logout"
        class="text-ui flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-control px-3 text-left hover:bg-tint"
        @click="askToLogOut"
      >
        <Icon icon="mdi:logout" class="size-5 text-ink-muted" aria-hidden="true" />
        Log out
      </button>
    </div>

    <ConfirmDialog
      :open="confirming"
      title="Log out?"
      message="You'll need to log in again to use Translate."
      confirm-label="Log out"
      :pending="loggingOut"
      @confirm="logOut"
      @cancel="confirming = false"
    />
  </div>
</template>
