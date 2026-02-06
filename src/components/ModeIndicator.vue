<script setup lang="ts">
const props = defineProps<{ isWorkMode: boolean }>();
</script>

<template>
  <div class="mode-indicator">
    <span :class="{ active: props.isWorkMode }">Work</span>
    <span :class="{ active: !props.isWorkMode }">Break</span>
  </div>
</template>

<style scoped>
.mode-indicator {
  margin-bottom: 0.5rem;
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  font-weight: bold;
  color: #888;
  font-size: 0.9rem;
}
.mode-indicator span.active {
  color: #ff4757;
}
</style>
