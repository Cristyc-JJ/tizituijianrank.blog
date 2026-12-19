<script setup lang="ts">
import { computed, ref } from 'vue';
import { brandsData } from '../data/brands';
import BrandCard from './BrandCard.vue';

const props = withDefaults(defineProps<{
  defaultFilter?: 'all' | 'verified' | 'budget' | 'onetime';
}>(), {
  defaultFilter: 'all'
});

const activeFilter = ref<string>(props.defaultFilter);

const filters = [
  { key: 'all', label: '全部收录 (12)' },
  { key: 'verified', label: '公开套餐已核验' },
  { key: 'budget', label: '低门槛月付 (≤ ¥15)' },
  { key: 'onetime', label: '含永久不限时流量包' },
  { key: 'pending', label: '资料待核实' }
];

const filteredBrands = computed(() => {
  switch (activeFilter.value) {
    case 'verified':
      return brandsData.filter((b) => b.plans.length > 0);
    case 'budget':
      return brandsData.filter((b) => b.startingMonthlyPrice !== null && b.startingMonthlyPrice <= 15);
    case 'onetime':
      return brandsData.filter((b) => b.plans.some((p) => p.onetimePrice !== null));
    case 'pending':
      return brandsData.filter((b) => b.plans.length === 0);
    default:
      return brandsData;
  }
});
</script>

<template>
  <div class="ttr-ranking-wrap">
    <div class="ttr-filter-bar" role="tablist" aria-label="排行榜筛选条件">
      <button
        v-for="f in filters"
        :key="f.key"
        type="button"
        class="ttr-filter-btn"
        :class="{ active: activeFilter === f.key }"
        @click="activeFilter = f.key"
      >
        {{ f.label }}
      </button>
    </div>

    <div class="ttr-ranking-note glass-surface">
      <span>排序说明：当前榜单按「站内主推标识 + 公开套餐接口透明度 + 核验完整度」排序，不虚构综合跑分或晚高峰测速评分。</span>
    </div>

    <TransitionGroup name="list" tag="div" class="ttr-grid-3">
      <BrandCard v-for="b in filteredBrands" :key="b.id" :brand="b" />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.ttr-ranking-note {
  padding: 12px 16px;
  border-radius: 14px;
  margin-bottom: 18px;
  font-size: 13px;
  color: var(--text-secondary);
}
</style>
