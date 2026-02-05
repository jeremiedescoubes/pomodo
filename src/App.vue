<script setup lang="ts">
import { ref, computed, onUnmounted } from "vue";

const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

const timeLeft = ref(WORK_TIME);
const isRunning = ref(false);
const isWorkMode = ref(true);
let timerInterval: number | null = null;

const displayTime = computed(() => {
  const minutes = Math.floor(timeLeft.value / 60);
  const seconds = timeLeft.value % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
});

function toggleTimer() {
  if (isRunning.value) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function startTimer() {
  isRunning.value = true;
  timerInterval = window.setInterval(() => {
    if (timeLeft.value > 0) {
      timeLeft.value--;
    } else {
      switchMode();
    }
  }, 1000);
}

function pauseTimer() {
  isRunning.value = false;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function resetTimer() {
  pauseTimer();
  timeLeft.value = isWorkMode.value ? WORK_TIME : BREAK_TIME;
}

function switchMode() {
  pauseTimer();
  isWorkMode.value = !isWorkMode.value;
  timeLeft.value = isWorkMode.value ? WORK_TIME : BREAK_TIME;
  // Auto start after mode switch? Let's keep it manual for simplicity or auto-start for better UX.
  // startTimer(); 
}

onUnmounted(() => {
  pauseTimer();
});
</script>

<template>
  <main class="container">
    <h1>Pomodoro</h1>

    <div class="timer-card">
      <div class="mode-indicator">
        <span :class="{ active: isWorkMode }">Work</span>
        <span :class="{ active: !isWorkMode }">Break</span>
      </div>

      <div class="timer-display">{{ displayTime }}</div>

      <div class="controls">
        <button @click="toggleTimer">
          {{ isRunning ? "Pause" : "Start" }}
        </button>
        <button @click="resetTimer">Reset</button>
        <button @click="switchMode">Switch to {{ isWorkMode ? 'Break' : 'Work' }}</button>
      </div>
    </div>
  </main>
</template>

<style scoped>
.timer-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin: 2rem auto;
  max-width: 300px;
}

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

.timer-display {
  font-size: 4rem;
  font-weight: bold;
  margin: 1rem 0;
  font-variant-numeric: tabular-nums;
}

.controls {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
}

button {
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  cursor: pointer;
}

@media (prefers-color-scheme: dark) {
  .timer-card {
    background: #1a1a1a;
    color: white;
  }
}
</style>
<style>
:root {
  font-family: Inter, Avenir, Helvetica, Arial, sans-serif;
  font-size: 16px;
  line-height: 24px;
  font-weight: 400;

  color: #0f0f0f;
  background-color: #f6f6f6;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  -webkit-text-size-adjust: 100%;
}

.container {
  margin: 0;
  padding-top: 10vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: 0.75s;
}

.logo.tauri:hover {
  filter: drop-shadow(0 0 2em #24c8db);
}

.row {
  display: flex;
  justify-content: center;
}

a {
  font-weight: 500;
  color: #646cff;
  text-decoration: inherit;
}

a:hover {
  color: #535bf2;
}

h1 {
  text-align: center;
}

input,
button {
  border-radius: 8px;
  border: 1px solid transparent;
  padding: 0.6em 1.2em;
  font-size: 1em;
  font-weight: 500;
  font-family: inherit;
  color: #0f0f0f;
  background-color: #ffffff;
  transition: border-color 0.25s;
  box-shadow: 0 2px 2px rgba(0, 0, 0, 0.2);
}

button {
  cursor: pointer;
}

button:hover {
  border-color: #396cd8;
}
button:active {
  border-color: #396cd8;
  background-color: #e8e8e8;
}

input,
button {
  outline: none;
}

#greet-input {
  margin-right: 5px;
}

@media (prefers-color-scheme: dark) {
  :root {
    color: #f6f6f6;
    background-color: #2f2f2f;
  }

  a:hover {
    color: #24c8db;
  }

  input,
  button {
    color: #ffffff;
    background-color: #0f0f0f98;
  }
  button:active {
    background-color: #0f0f0f69;
  }
}

</style>