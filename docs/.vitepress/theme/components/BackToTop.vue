<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

const visible = ref(false);

function onScroll() {
  visible.value = window.scrollY > 420;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <button
    v-show="visible"
    type="button"
    class="ttr-back-top glass-surface"
    aria-label="返回顶部"
    @click="scrollToTop"
  >
    ↑
  </button>
</template>

<style scoped>
.ttr-back-top {
  position: fixed;
  right: 22px;
  bottom: 24px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: var(--accent-blue);
  cursor: pointer;
  z-index: 50;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.ttr-back-top:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-glass-hover);
}
</style>
