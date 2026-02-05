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
  margin-bottom: 1rem;
  display: flex;
  justify-content: center;
  gap: 1rem;
  font-weight: bold;
  color: #888;
}
.mode-indicator span.active {
  color: #ff4757;
}
</style>
