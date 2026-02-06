<script setup lang="ts">
import { ref, onMounted, watch, onUnmounted } from 'vue';

const props = defineProps<{
  url: string;
  shouldPlay: boolean;
}>();

const playerContainer = ref<HTMLElement | null>(null);
let player: any = null;
const isPlayerReady = ref(false);

// Extract Video ID from YouTube URL
function getYouTubeId(url: string) {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

function loadYouTubeAPI() {
  if ((window as any).YT && (window as any).YT.Player) return Promise.resolve();
  
  return new Promise<void>((resolve) => {
    // If the script is already there, we just wait for the callback
    if (document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const checkYT = setInterval(() => {
            if ((window as any).YT && (window as any).YT.Player) {
                clearInterval(checkYT);
                resolve();
            }
        }, 100);
        return;
    }

    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    
    (window as any).onYouTubeIframeAPIReady = () => {
      resolve();
    };
  });
}

function initPlayer() {
  const videoId = getYouTubeId(props.url);
  if (!videoId || !playerContainer.value) {
    if (player) {
      player.destroy();
      player = null;
    }
    return;
  }

  if (player) {
    player.loadVideoById(videoId);
    return;
  }

  player = new (window as any).YT.Player(playerContainer.value, {
    height: '0',
    width: '0',
    videoId: videoId,
    playerVars: {
      'autoplay': props.shouldPlay ? 1 : 0,
      'controls': 0,
      'disablekb': 1,
      'fs': 0,
    },
    events: {
      'onReady': () => {
        isPlayerReady.value = true;
        updatePlayerState();
      },
      'onStateChange': (event: any) => {
        // Handle end of video, etc if needed. 
        // 0 is ended
        if (event.data === 0) {
            player.playVideo(); // Loop
        }
      }
    }
  });
}

function updatePlayerState() {
  if (player && isPlayerReady.value && player.playVideo && player.pauseVideo) {
    if (props.shouldPlay) {
      player.playVideo();
    } else {
      player.pauseVideo();
    }
  }
}

watch(() => props.url, () => {
  initPlayer();
});

watch(() => props.shouldPlay, () => {
  updatePlayerState();
});

onMounted(async () => {
  await loadYouTubeAPI();
  initPlayer();
});

onUnmounted(() => {
  if (player) {
    player.destroy();
  }
});
</script>

<template>
  <div class="youtube-player">
    <div ref="playerContainer"></div>
  </div>
</template>

<style scoped>
.youtube-player {
  display: none;
}
</style>
