<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const progress = ref(0);

function updateProgress() {
  const doc = document.documentElement;
  const scrollTop = window.scrollY || doc.scrollTop;
  const scrollHeight = doc.scrollHeight - doc.clientHeight;
  progress.value = scrollHeight > 0 ? Math.min(100, Math.round((scrollTop / scrollHeight) * 100)) : 0;
}

onMounted(() => {
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress);
});
</script>

<template>
  <div class="ttr-progress-track" aria-hidden="true">
    <div class="ttr-progress-fill" :style="{ width: `${progress}%` }"></div>
  </div>
</template>

<style scoped>
.ttr-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 60;
  pointer-events: none;
  background: transparent;
}

.ttr-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #5b8def, #38bdf8);
  transition: width 0.1s linear;
}
</style>
