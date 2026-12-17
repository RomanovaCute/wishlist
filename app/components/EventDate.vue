<template>
  <NuxtTime
    :datetime="date"
    day="numeric"
    month="long"
    year="numeric"
    time-zone="UTC"
    locale="ru-RU"
  />
</template>

<script setup lang="ts">
defineProps<{ date: string }>()
</script>
