<script setup lang="ts">
import type { BrandItem } from '../data/brands';
import { formatPrice, handleBrandRegisterClick } from '../data/brands';

defineProps<{
  brand: BrandItem;
}>();
</script>

<template>
  <article class="ttr-brand-card glass-card" :class="{ 'is-featured': brand.featured }">
    <div class="ttr-bc-top-meta">
      <div class="ttr-bc-top-left">
        <span class="ttr-rank-num">#{{ String(brand.rank).padStart(2, '0') }}</span>
        <span v-if="brand.featured" class="ttr-badge ttr-badge-blue">唯一主推</span>
      </div>
      <span
        class="ttr-badge"
        :class="brand.plans.length ? 'ttr-badge-mint' : 'ttr-badge-amber'"
      >
        {{ brand.plans.length ? '公开套餐已核验' : '参考价已核验' }}
      </span>
    </div>

    <div class="ttr-bc-identity">
      <div class="ttr-brand-logo-box">
        <img :src="brand.logo" :alt="`${brand.name} 官方 Logo`" width="44" height="44" loading="lazy" />
      </div>
      <div class="ttr-bc-names">
        <h3 class="ttr-bc-title">{{ brand.name }}</h3>
        <span class="ttr-bc-sub">{{ brand.englishName || brand.plansStatus }}</span>
      </div>
    </div>

    <p class="ttr-bc-summary">{{ brand.summary }}</p>

    <div class="ttr-kv-grid">
      <div class="ttr-kv-item">
        <div class="ttr-kv-label">月付起价</div>
        <div class="ttr-kv-value">{{ formatPrice(brand.startingMonthlyPrice) }}</div>
      </div>
      <div class="ttr-kv-item">
        <div class="ttr-kv-label">年付起价</div>
        <div class="ttr-kv-value">{{ formatPrice(brand.startingYearlyPrice) }}</div>
      </div>
      <div class="ttr-kv-item">
        <div class="ttr-kv-label">线路资料</div>
        <div class="ttr-kv-value">{{ brand.lineType.slice(0, 22) }}{{ brand.lineType.length > 22 ? '…' : '' }}</div>
      </div>
      <div class="ttr-kv-item">
        <div class="ttr-kv-label">核验日期</div>
        <div class="ttr-kv-value">{{ brand.verifiedAt }}</div>
      </div>
    </div>

    <div class="ttr-bc-actions">
      <a :href="`/brands/${brand.id}`" class="ttr-btn-secondary">查看档案</a>
      <a
        :href="brand.registerUrl"
        target="_blank"
        rel="noopener noreferrer sponsored"
        class="ttr-btn-primary"
        @click="handleBrandRegisterClick(brand, $event)"
        @auxclick="handleBrandRegisterClick(brand, $event)"
      >
        官网入口
      </a>
    </div>
  </article>
</template>

<style scoped>
.ttr-brand-card {
  padding: 20px;
  border-radius: var(--radius-brand);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
}

.ttr-brand-card.is-featured {
  border-color: rgba(91, 141, 239, 0.34);
  background: linear-gradient(180deg, rgba(237, 244, 255, 0.52) 0%, rgba(255, 255, 255, 0.94) 100%);
}

.ttr-bc-top-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.ttr-bc-top-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.ttr-bc-identity {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.ttr-rank-num {
  font-size: 12.5px;
  font-weight: 700;
  color: var(--accent-blue);
  background: var(--accent-blue-soft);
  padding: 4px 9px;
  border-radius: 10px;
  white-space: nowrap;
}

.ttr-bc-names {
  min-width: 0;
  flex: 1;
}

.ttr-bc-title {
  margin: 0 !important;
  font-size: 17px !important;
  font-weight: 700 !important;
  color: var(--text-primary);
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ttr-bc-sub {
  display: block;
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ttr-bc-summary {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.65;
  color: var(--text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ttr-bc-actions {
  display: flex;
  gap: 10px;
  margin-top: auto;
}

.ttr-bc-actions a {
  flex: 1;
  padding: 9px 12px;
  font-size: 13.5px;
  white-space: nowrap;
}
</style>
