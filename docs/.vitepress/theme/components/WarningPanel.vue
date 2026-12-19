<script setup lang="ts">
withDefaults(defineProps<{
  title?: string;
  items: string[];
}>(), {
  title: '风险提示与购前注意事项'
});
</script>

<template>
  <aside class="ttr-warning glass-surface" aria-label="注意事项提示">
    <div class="ttr-warning-head">
      <span class="ttr-badge ttr-badge-amber">注意核对</span>
      <strong>{{ title }}</strong>
    </div>
    <ul class="ttr-warning-list">
      <li v-for="(item, i) in items" :key="i">{{ item }}</li>
    </ul>
  </aside>
</template>

<style scoped>
.ttr-warning {
  padding: 18px 22px;
  border-radius: var(--radius-card);
  margin: 24px 0;
  background: linear-gradient(135deg, rgba(254, 246, 231, 0.72), rgba(255, 255, 255, 0.92));
  border-color: rgba(217, 119, 6, 0.22);
}

.ttr-warning-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
  color: var(--text-primary);
}

.ttr-warning-list {
  margin: 0 !important;
  padding-left: 20px;
}

.ttr-warning-list li {
  font-size: 14.5px !important;
  line-height: 1.75 !important;
  margin: 6px 0 !important;
}
</style>
