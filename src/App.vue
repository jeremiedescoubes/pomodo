<script setup lang="ts">
// import ModeIndicator from "./components/ModeIndicator.vue";
import { ref, computed } from "vue";
import TimerDisplay from "./components/TimerDisplay.vue";
import TimerControls from "./components/TimerControls.vue";
import YouTubePlayer from "./components/YouTubePlayer.vue";
import { usePomodoro } from "./composables/usePomodoro";

const { isWorkMode, isRunning, displayTime, toggle, reset, switchMode } = usePomodoro();

const activeTab = ref<'timer' | 'settings'>('timer');
const youtubeUrl = ref('');

const shouldPlayMusic = computed(() => {
  return isRunning.value && isWorkMode.value && !!youtubeUrl.value;
});
</script>

<template>
  <main class="container">
    <div class="timer-card">
      <div class="tabs">
        <button 
          :class="{ active: activeTab === 'timer' }" 
          @click="activeTab = 'timer'"
        >
          Timer
        </button>
        <button 
          :class="{ active: activeTab === 'settings' }" 
          @click="activeTab = 'settings'"
        >
          Music
        </button>
      </div>

      <div v-show="activeTab === 'timer'">
        <TimerDisplay :time="displayTime" />
        <TimerControls
          :is-running="isRunning"
          :is-work-mode="isWorkMode"
          @toggle="toggle"
          @reset="reset"
          @switch-mode="switchMode"
        />
      </div>

      <div v-show="activeTab === 'settings'" class="settings-tab">
        <input 
          v-model="youtubeUrl" 
          placeholder="YouTube URL for music"
          class="url-input"
        />
        <p class="hint">Music plays during focus mode</p>
      </div>

      <YouTubePlayer :url="youtubeUrl" :should-play="shouldPlayMusic" />
    </div>
  </main>
</template>

<style scoped>
.timer-card {
  background: white;
  padding: .5rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin: .2rem auto;
  max-width: 240px;
}

.tabs {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.tabs button {
  padding: 0.2rem 0.5rem;
  font-size: 0.8rem;
  background: transparent;
  box-shadow: none;
  border: 1px solid transparent;
  opacity: 0.6;
}

.tabs button.active {
  opacity: 1;
  border-bottom: 2px solid #396cd8;
  border-radius: 0;
}

.settings-tab {
  padding: 0.5rem 0;
}

.url-input {
  width: 90%;
  margin-bottom: 0.5rem;
}

.hint {
  font-size: 0.7rem;
  color: #666;
  margin: 0;
}

@media (prefers-color-scheme: dark) {
  .timer-card {
    background: #1a1a1a;
    color: white;
  }
  .hint {
    color: #aaa;
  }
  .tabs button.active {
    border-bottom-color: #24c8db;
  }
}
</style>
<style>
:root {
  font-family: Inter, Avenir, Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 20px;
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
  border-radius: 6px;
  border: 1px solid transparent;
  padding: 0.4em 0.8em;
  font-size: 0.9em;
  font-weight: 500;
  font-family: inherit;
  color: #0f0f0f;
  background-color: #ffffff;
  transition: border-color 0.25s;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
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