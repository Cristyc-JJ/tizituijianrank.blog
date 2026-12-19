<script setup lang="ts">
import { computed, ref } from 'vue';

const price = ref<number>(23.5);
const trafficGB = ref<number>(120);
const multiplier = ref<number>(1);
const cycleMonths = ref<number>(1);

const effectiveGB = computed(() => {
  if (!trafficGB.value || !multiplier.value) return 0;
  return +(trafficGB.value / multiplier.value).toFixed(1);
});

const perGbCost = computed(() => {
  if (!effectiveGB.value || !cycleMonths.value) return '0.00';
  return (price.value / (effectiveGB.value * cycleMonths.value)).toFixed(2);
});

const monthlyCost = computed(() => {
  if (!cycleMonths.value) return '0.00';
  return (price.value / cycleMonths.value).toFixed(2);
});
</script>

<template>
  <section class="ttr-calc glass-card" aria-label="套餐真实每 GB 成本计算器">
    <div class="ttr-calc-head">
      <span class="ttr-badge ttr-badge-blue">交互式工具</span>
      <h3>机场套餐真实单 GB 成本计算器</h3>
    </div>

    <div class="ttr-calc-grid">
      <label class="ttr-calc-field">
        <span>套餐周期实付价格（元）</span>
        <input v-model.number="price" type="number" min="1" step="0.5" />
      </label>
      <label class="ttr-calc-field">
        <span>每月标称流量（GB）</span>
        <input v-model.number="trafficGB" type="number" min="1" step="10" />
      </label>
      <label class="ttr-calc-field">
        <span>主力节点流量倍率</span>
        <select v-model.number="multiplier">
          <option :value="0.5">0.5x（半倍）</option>
          <option :value="1">1x（标准透明倍率）</option>
          <option :value="1.5">1.5x</option>
          <option :value="2">2x（双倍扣费）</option>
          <option :value="3">3x（三倍扣费）</option>
        </select>
      </label>
      <label class="ttr-calc-field">
        <span>付款周期（月数）</span>
        <select v-model.number="cycleMonths">
          <option :value="1">月付（1 个月）</option>
          <option :value="3">季付（3 个月）</option>
          <option :value="6">半年付（6 个月）</option>
          <option :value="12">年付（12 个月）</option>
        </select>
      </label>
    </div>

    <div class="ttr-calc-results">
      <div class="ttr-kv-item">
        <div class="ttr-kv-label">每月实际可用有效流量</div>
        <div class="ttr-kv-value">{{ effectiveGB }} GB</div>
      </div>
      <div class="ttr-kv-item">
        <div class="ttr-kv-label">折合每月支出</div>
        <div class="ttr-kv-value">¥{{ monthlyCost }} / 月</div>
      </div>
      <div class="ttr-kv-item">
        <div class="ttr-kv-label">真实每 GB 成本</div>
        <div class="ttr-kv-value" style="color: var(--accent-blue);">¥{{ perGbCost }} / GB</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ttr-calc {
  padding: 22px;
  margin: 24px 0;
}

.ttr-calc-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.ttr-calc-head h3 {
  margin: 0 !important;
  font-size: 18px !important;
}

.ttr-calc-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 16px;
}

.ttr-calc-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  color: var(--text-secondary);
}

.ttr-calc-field input,
.ttr-calc-field select {
  padding: 9px 12px;
  border-radius: 12px;
  border: 1px solid var(--border-subtle);
  background: #ffffff;
  color: var(--text-primary);
  font-size: 14px;
}

.ttr-calc-results {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

@media (max-width: 768px) {
  .ttr-calc-grid,
  .ttr-calc-results {
    grid-template-columns: 1fr;
  }
}
</style>
