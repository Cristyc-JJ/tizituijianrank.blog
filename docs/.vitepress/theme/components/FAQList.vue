<script setup lang="ts">
import { ref } from 'vue';

export interface FaqItem {
  q: string;
  a: string;
}

defineProps<{
  items: FaqItem[];
}>();

const openIndex = ref<number | null>(0);
function toggle(idx: number) {
  openIndex.value = openIndex.value === idx ? null : idx;
}
</script>

<template>
  <div class="ttr-faq-list">
    <div v-for="(item, idx) in items" :key="idx" class="ttr-faq-item glass-surface">
      <button
        type="button"
        class="ttr-faq-q"
        :aria-expanded="openIndex === idx"
        @click="toggle(idx)"
      >
        <span>{{ item.q }}</span>
        <span class="ttr-faq-icon">{{ openIndex === idx ? '−' : '+' }}</span>
      </button>
      <div v-show="openIndex === idx" class="ttr-faq-a">
        <p>{{ item.a }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ttr-faq-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ttr-faq-item {
  border-radius: var(--radius-brand);
  overflow: hidden;
}

.ttr-faq-q {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  padding: 16px 20px;
  background: transparent;
  border: none;
  text-align: left;
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  cursor: pointer;
}

.ttr-faq-icon {
  font-size: 18px;
  color: var(--accent-blue);
  flex-shrink: 0;
}

.ttr-faq-a {
  padding: 0 20px 18px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--text-secondary);
}

.ttr-faq-a p {
  margin: 0;
}
</style>
