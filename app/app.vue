<template>
  <UApp :locale="ru">
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import { ru } from '@nuxt/ui/locale'

useHead({ titleTemplate: (title?: string | null): string => (title ? `${title} - Вишлист` : 'Вишлист') })
</script>
