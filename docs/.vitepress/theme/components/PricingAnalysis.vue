<script setup lang="ts">
import { computed } from 'vue';
import { getBrandById, formatPrice, calcPerGb } from '../data/brands';

const props = defineProps<{
  brandId: string;
}>();

const brand = computed(() => getBrandById(props.brandId));
</script>

<template>
  <section v-if="brand && brand.plans.length" class="ttr-pricing glass-surface" aria-label="套餐成本深度分析">
    <div class="ttr-pricing-head">
      <span class="ttr-badge ttr-badge-blue">套餐成本拆解</span>
      <strong>{{ brand.name }}（{{ brand.trafficMultiplier }}）</strong>
    </div>
    <div class="ttr-table-scroll">
      <table class="ttr-table">
        <thead>
          <tr>
            <th>档位</th>
            <th>流量配额</th>
            <th>月付</th>
            <th>年付</th>
            <th>一次性</th>
            <th>月付单价</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(p, i) in brand.plans" :key="i">
            <td><strong>{{ p.name }}</strong></td>
            <td>{{ p.trafficGB ? `${p.trafficGB} GB` : '待核实' }}</td>
            <td>{{ formatPrice(p.monthPrice) }}</td>
            <td>{{ formatPrice(p.yearPrice) }}</td>
            <td>{{ formatPrice(p.onetimePrice) }}</td>
            <td>{{ calcPerGb(p.monthPrice, p.trafficGB) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.ttr-pricing {
  padding: 20px;
  border-radius: var(--radius-card);
  margin: 24px 0;
}

.ttr-pricing-head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}
</style>
