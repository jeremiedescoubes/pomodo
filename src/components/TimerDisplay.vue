<script setup lang="ts">
const props = defineProps<{ time: string }>();
</script>

<template>
  <div class="timer-display">{{ props.time }}</div>
</template>

<style scoped>
.timer-display {
  font-size: 4rem;
  font-weight: bold;
  margin: 1rem 0;
  font-variant-numeric: tabular-nums;
}
</style>
