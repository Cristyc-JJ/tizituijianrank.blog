<script setup lang="ts">
import { computed } from 'vue';
import { getFeaturedBrand, formatPrice, handleBrandRegisterClick } from '../data/brands';

const props = withDefaults(defineProps<{
  variant?: 'hero' | 'banner' | 'ranking' | 'inline' | 'footer' | 'sidebar';
}>(), {
  variant: 'inline'
});

const brand = computed(() => getFeaturedBrand());
const lowestMonth = computed(() => formatPrice(brand.value.startingMonthlyPrice));
const lowestYear = computed(() => formatPrice(brand.value.startingYearlyPrice));
</script>

<template>
  <aside
    :class="['ttr-promo-box', `ttr-promo-${props.variant}`, 'glass-card']"
    aria-label="重点推荐品牌商业推广"
  >
    <div class="ttr-promo-top">
      <div class="ttr-promo-badges">
        <span class="ttr-badge ttr-badge-blue">唯一重点推荐 · 商业推广</span>
        <span v-if="props.variant !== 'sidebar'" class="ttr-promo-disclosure">核验于 {{ brand.verifiedAt }}</span>
      </div>
      <span v-if="props.variant !== 'sidebar'" class="ttr-badge ttr-badge-mint">{{ brand.verificationStatus }}</span>
    </div>

    <div class="ttr-promo-body">
      <div class="ttr-brand-logo-box" :class="{ 'ttr-logo-sm': props.variant === 'sidebar' }">
        <img :src="brand.logo" :alt="`${brand.name} 官方 Logo`" width="46" height="46" loading="lazy" />
      </div>
      <div class="ttr-promo-info">
        <div class="ttr-promo-title">
          <strong>{{ brand.name }}</strong>
          <span v-if="brand.englishName" class="ttr-promo-en">{{ brand.englishName }}</span>
        </div>
        <p class="ttr-promo-desc">
          {{ props.variant === 'sidebar' ? '全 IPLC 专线 · 1x 倍率 · 不限设备数' : brand.positioning }}
        </p>
        <div v-if="props.variant !== 'inline' && props.variant !== 'sidebar'" class="ttr-promo-meta">
          <span>月付起价：<b>{{ lowestMonth }}</b></span>
          <span>年付起价：<b>{{ lowestYear }}</b></span>
          <span>线路：<b>{{ brand.lineType }}</b></span>
          <span>客户端：<b>{{ brand.clients }}</b></span>
        </div>
      </div>
      <div class="ttr-promo-actions">
        <a
          :href="brand.registerUrl"
          target="_blank"
          rel="noopener noreferrer sponsored"
          class="ttr-btn-primary"
          @click="handleBrandRegisterClick(brand, $event)"
          @auxclick="handleBrandRegisterClick(brand, $event)"
        >
          前往官方注册
        </a>
        <a v-if="props.variant !== 'sidebar'" :href="`/brands/${brand.id}`" class="ttr-btn-secondary">品牌档案</a>
        <a v-if="props.variant === 'hero' || props.variant === 'banner'" href="/reviews/edgenode-review" class="ttr-btn-secondary">深度评测</a>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.ttr-promo-box {
  padding: 20px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, rgba(237, 244, 255, 0.78), rgba(255, 255, 255, 0.94));
  border-color: rgba(91, 141, 239, 0.25);
}

.ttr-promo-sidebar {
  padding: 14px;
  margin: 18px 0 0;
  border-radius: 18px;
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  overflow: hidden;
}

.ttr-promo-sidebar .ttr-promo-body {
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.ttr-promo-sidebar .ttr-promo-info {
  flex: none;
  width: 100%;
}

.ttr-promo-sidebar .ttr-promo-actions {
  width: 100%;
}

.ttr-promo-sidebar .ttr-promo-actions a {
  width: 100%;
  padding: 8px 12px;
  font-size: 13px;
}

.ttr-logo-sm {
  width: 40px;
  height: 40px;
}

.ttr-promo-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.ttr-promo-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.ttr-promo-body {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.ttr-promo-info {
  flex: 1 1 260px;
  min-width: 0;
}

.ttr-promo-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 17px;
  color: var(--text-primary);
}

.ttr-promo-en {
  font-size: 12.5px;
  color: var(--text-secondary);
  font-weight: 500;
}

.ttr-promo-desc {
  margin: 4px 0 8px;
  font-size: 13.5px;
  color: var(--text-secondary);
  line-height: 1.55;
}

.ttr-promo-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12.5px;
  color: var(--text-secondary);
}

.ttr-promo-meta b {
  color: var(--text-primary);
}

.ttr-promo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 640px) {
  .ttr-promo-actions {
    width: 100%;
  }
  .ttr-promo-actions a {
    flex: 1 1 130px;
  }
}
</style>
