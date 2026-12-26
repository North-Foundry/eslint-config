<script setup lang="ts">
const load = async (): Promise<void> => { await Promise.resolve() }
load()
</script>

<template>
  <p v-for="item in [1, 2]">{{ item }}</p>
</template>
