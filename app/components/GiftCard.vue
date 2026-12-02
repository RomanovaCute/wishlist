<template>
  <UCard
    class="h-full"
    :ui="{ root: 'flex flex-col', body: 'flex flex-1 flex-col gap-2' }"
  >
    <p class="font-medium break-words">
      {{ gift.title }}
    </p>
    <p
      v-if="gift.price"
      class="text-xl font-bold"
    >
      {{ formatPrice(gift.price) }}
    </p>
    <p
      v-if="gift.note"
      class="text-sm text-muted break-words whitespace-pre-line"
    >
      {{ gift.note }}
    </p>
    <UButton
      v-if="gift.url && store"
      :to="gift.url"
      target="_blank"
      :label="store"
      trailing-icon="i-lucide-external-link"
      color="neutral"
      variant="soft"
      size="sm"
      class="self-start"
    />
    <div class="mt-auto flex items-center gap-1 pt-2">
      <slot name="actions" />
    </div>
  </UCard>
</template>

<script setup lang="ts">
const props = defineProps<{
  gift: GiftFields
}>()

const store = computed(() => props.gift.url ? new URL(props.gift.url).hostname.replace(/^www\./, '') : null)
</script>
