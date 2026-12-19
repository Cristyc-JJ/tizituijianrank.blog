<script setup lang="ts">
export interface StepItem {
  title: string;
  detail: string;
}

defineProps<{
  title?: string;
  steps: StepItem[];
}>();
</script>

<template>
  <section class="ttr-step-guide glass-surface" aria-label="操作步骤指南">
    <h3 v-if="title" class="ttr-step-heading">{{ title }}</h3>
    <ol class="ttr-step-list">
      <li v-for="(s, idx) in steps" :key="idx" class="ttr-step-item">
        <span class="ttr-step-num">{{ idx + 1 }}</span>
        <div class="ttr-step-content">
          <strong>{{ s.title }}</strong>
          <p>{{ s.detail }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.ttr-step-guide {
  padding: 22px 24px;
  border-radius: var(--radius-card);
  margin: 24px 0;
}

.ttr-step-heading {
  margin: 0 0 16px !important;
  font-size: 18px !important;
}

.ttr-step-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ttr-step-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin: 0 !important;
}

.ttr-step-num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--accent-blue);
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.ttr-step-content strong {
  display: block;
  font-size: 15.5px;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.ttr-step-content p {
  margin: 0 !important;
  font-size: 14.5px !important;
  line-height: 1.75 !important;
  color: var(--text-secondary) !important;
}
</style>
