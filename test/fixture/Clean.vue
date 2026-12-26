<script setup lang="ts">
import { type Size, area } from './shapes'

const props = defineProps<{ size: Size }>()
const element: HTMLElement | null = document.querySelector('main')
</script>

<template>
  <p :title="element?.title">
    {{ area(props.size) }}
  </p>
</template>
