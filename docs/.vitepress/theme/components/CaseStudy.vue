<script setup lang="ts">
defineProps<{
  title: string;
  scenario: string;
  solution: string;
  takeaway: string;
}>();
</script>

<template>
  <aside class="ttr-case glass-card" aria-label="实际场景案例分析">
    <div class="ttr-case-top">
      <span class="ttr-badge ttr-badge-mint">场景案例</span>
      <strong>{{ title }}</strong>
    </div>
    <div class="ttr-case-grid">
      <div>
        <div class="ttr-kv-label">用户需求与网络痛点</div>
        <p>{{ scenario }}</p>
      </div>
      <div>
        <div class="ttr-kv-label">合理配置与解决思路</div>
        <p>{{ solution }}</p>
      </div>
    </div>
    <div class="ttr-case-takeaway">
      <strong>结论：</strong>{{ takeaway }}
    </div>
  </aside>
</template>

<style scoped>
.ttr-case {
  padding: 20px 22px;
  margin: 24px 0;
}

.ttr-case-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}

.ttr-case-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.ttr-case-grid p {
  margin: 4px 0 0 !important;
  font-size: 14.5px !important;
  line-height: 1.7 !important;
  color: var(--text-secondary) !important;
}

.ttr-case-takeaway {
  margin-top: 14px;
  padding: 10px 14px;
  border-radius: 12px;
  background: var(--bg-secondary);
  font-size: 14px;
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .ttr-case-grid {
    grid-template-columns: 1fr;
  }
}
</style>
