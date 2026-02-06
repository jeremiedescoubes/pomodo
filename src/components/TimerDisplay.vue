<script setup lang="ts">
const props = defineProps<{ time: string }>();
</script>

<template>
  <div class="timer-display">{{ props.time }}</div>
</template>

<style scoped>
.timer-display {
  font-size: 2.5rem;
  font-weight: bold;
  margin: 0.5rem 0;
  font-variant-numeric: tabular-nums;
}
</style>
