<script setup lang="ts">
const routes = [
  { name: 'IPLC / IEPL 跨境专线', path: '本地终端 → 国内 BGP 入口 ══ 内网专线直达 ══▶ 境外落地机房', note: '避开普通民用公网国际出口，晚高峰丢包与抖动控制最佳，带宽成本最高。' },
  { name: 'BGP 多线中转', path: '本地终端 → 国内三网 BGP 入口 ── 优质机房出口 ──▶ 境外落地机房', note: '有效改善电信/联通/移动跨网绕路问题，性价比高，极端高峰仍受公网环境影响。' },
  { name: '普通公网直连', path: '本地终端 → 运营商民用国际出口 ─ ─ 公网拥塞路由 ─ ─▶ 境外 VPS', note: '成本最低，但在晚 20:00–23:00 高峰期丢包率与延迟波动通常较为明显。' }
];
</script>

<template>
  <section class="ttr-route-exp glass-surface" aria-label="线路传输路径示意图">
    <h3 style="margin-top:0;">三类常见跨境线路传输路径对比（结构示意）</h3>
    <div class="ttr-route-list">
      <div v-for="(r, i) in routes" :key="i" class="ttr-route-row glass-card">
        <div class="ttr-route-name">{{ r.name }}</div>
        <code class="ttr-route-path">{{ r.path }}</code>
        <p class="ttr-route-note">{{ r.note }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ttr-route-exp {
  padding: 22px;
  border-radius: var(--radius-card);
  margin: 24px 0;
}

.ttr-route-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ttr-route-row {
  padding: 16px 18px;
}

.ttr-route-name {
  font-size: 15px;
  font-weight: 700;
  color: var(--accent-blue-hover);
  margin-bottom: 6px;
}

.ttr-route-path {
  display: block;
  padding: 8px 12px;
  border-radius: 10px;
  background: var(--bg-secondary);
  font-size: 13px;
  color: var(--text-primary);
  overflow-x: auto;
  white-space: nowrap;
}

.ttr-route-note {
  margin: 8px 0 0 !important;
  font-size: 13.5px !important;
  color: var(--text-secondary) !important;
}
</style>
