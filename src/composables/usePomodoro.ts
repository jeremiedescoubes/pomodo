import { ref, computed, onUnmounted } from "vue";

const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

export function usePomodoro() {
  const timeLeft = ref(WORK_TIME);
  const isRunning = ref(false);
  const isWorkMode = ref(true);
  let timerInterval: number | null = null;

  const displayTime = computed(() => {
    const minutes = Math.floor(timeLeft.value / 60);
    const seconds = timeLeft.value % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  });

  function start() {
    if (isRunning.value) return;
    isRunning.value = true;
    timerInterval = window.setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value--;
      } else {
        switchMode();
      }
    }, 1000);
  }

  function pause() {
    isRunning.value = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function reset() {
    pause();
    timeLeft.value = isWorkMode.value ? WORK_TIME : BREAK_TIME;
  }

  function switchMode() {
    pause();
    isWorkMode.value = !isWorkMode.value;
    timeLeft.value = isWorkMode.value ? WORK_TIME : BREAK_TIME;
  }

  function toggle() {
    if (isRunning.value) {
      pause();
    } else {
      start();
    }
  }

  onUnmounted(() => {
    pause();
  });

  return {
    timeLeft,
    isRunning,
    isWorkMode,
    displayTime,
    start,
    pause,
    reset,
    switchMode,
    toggle,
  };
}
