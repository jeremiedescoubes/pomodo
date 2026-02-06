<script setup lang="ts">
const props = defineProps<{ isRunning: boolean; isWorkMode: boolean }>();

const emit = defineEmits<{
  (e: 'toggle'): void;
  (e: 'reset'): void;
  (e: 'switch-mode'): void;
}>();
</script>

<template>
  <div class="controls">
    <button @click="emit('toggle')">
      {{ props.isRunning ? 'Pause' : 'Start' }}
    </button>
    <button @click="emit('reset')">Reset</button>
    <button @click="emit('switch-mode')">Switch to {{ props.isWorkMode ? 'Break' : 'Work' }}</button>
  </div>
</template>

<style scoped>
.controls {
  display: flex;
  justify-content: center;
  gap: 0.4rem;
}
</style>
