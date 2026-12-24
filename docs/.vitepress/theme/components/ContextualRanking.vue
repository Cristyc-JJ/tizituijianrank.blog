<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import rankingsRaw from '../../../../data/rankings.json';
import { getBrandById, formatPrice, handleBrandRegisterClick } from '../data/brands';

interface RankingEntry {
  rank: number;
  brandId: string;
  highlight: string;
  reason: string;
  reviewUrl?: string;
}

interface RankingConfig {
  id: string;
  title: string;
  subtitle: string;
  criteria: string[];
  updatedAt: string;
  sources: string[];
  items: RankingEntry[];
}

const props = defineProps<{
  rankingId?: string;
}>();

const { frontmatter } = useData();
const resolvedId = computed(() => props.rankingId || frontmatter.value.rankingId || 'annual-2026');
const ranking = computed<RankingConfig>(() => {
  const dict = rankingsRaw as Record<string, RankingConfig>;
  return dict[resolvedId.value] || dict['annual-2026'];
});

const enrichedItems = computed(() =>
  ranking.value.items
    .map((entry) => {
      const brand = getBrandById(entry.brandId);
      if (!brand) return null;
      return {
        ...entry,
        brand
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
);
</script>

<template>
  <section class="ttr-ctx-rank glass-surface" aria-label="主题独立推荐排行榜">
    <div class="ttr-ctx-head">
      <div>
        <div class="ttr-ctx-eyebrow">
          <span class="ttr-badge ttr-badge-blue">本篇专属主题榜单</span>
          <span class="ttr-ctx-date">资料核验更新：{{ ranking.updatedAt }}</span>
        </div>
        <h2 class="ttr-ctx-title">{{ ranking.title }}</h2>
        <p class="ttr-ctx-sub">{{ ranking.subtitle }}</p>
      </div>
    </div>

    <div class="ttr-ctx-criteria">
      <strong>本榜评价与排序依据：</strong>
      <ul>
        <li v-for="(c, i) in ranking.criteria" :key="i">{{ c }}</li>
      </ul>
    </div>

    <div class="ttr-ctx-list">
      <article
        v-for="item in enrichedItems"
        :key="item.brandId"
        class="ttr-ctx-card glass-card"
        :class="{ 'is-featured': item.brand.featured }"
      >
        <div class="ttr-ctx-card-top">
          <div class="ttr-ctx-card-id">
            <span class="ttr-ctx-rank-badge">#{{ item.rank }}</span>
            <div class="ttr-brand-logo-box">
              <img :src="item.brand.logo" :alt="`${item.brand.name} 官方 Logo`" width="42" height="42" loading="lazy" />
            </div>
            <div>
              <div class="ttr-ctx-name-row">
                <strong>{{ item.brand.name }}</strong>
                <span v-if="item.brand.englishName" class="ttr-ctx-en">{{ item.brand.englishName }}</span>
                <span v-if="item.brand.featured" class="ttr-badge ttr-badge-blue">唯一主推 · 商业推荐</span>
              </div>
              <div class="ttr-ctx-highlight">{{ item.highlight }}</div>
            </div>
          </div>
          <span class="ttr-badge ttr-badge-mint">{{ item.brand.verificationStatus }}</span>
        </div>

        <p class="ttr-ctx-reason">{{ item.reason }}</p>

        <div class="ttr-ctx-specs">
          <div class="ttr-ctx-spec">
            <span>月付 / 年付</span>
            <b>{{ formatPrice(item.brand.startingMonthlyPrice) }} / {{ formatPrice(item.brand.startingYearlyPrice) }}</b>
          </div>
          <div class="ttr-ctx-spec">
            <span>流量与倍率</span>
            <b>{{ item.brand.plansStatus }} · {{ item.brand.trafficMultiplier }}</b>
          </div>
          <div class="ttr-ctx-spec">
            <span>线路资料</span>
            <b>{{ item.brand.lineType }}</b>
          </div>
          <div class="ttr-ctx-spec">
            <span>客户端支持</span>
            <b>{{ item.brand.clients }}</b>
          </div>
        </div>

        <div class="ttr-ctx-actions">
          <a :href="`/brands/${item.brand.id}`" class="ttr-btn-secondary">品牌档案</a>
          <a v-if="item.reviewUrl && item.reviewUrl !== `/brands/${item.brand.id}`" :href="item.reviewUrl" class="ttr-btn-secondary">相关评测</a>
          <a
            :href="item.brand.registerUrl"
            target="_blank"
            rel="noopener noreferrer sponsored"
            class="ttr-btn-primary"
            @click="handleBrandRegisterClick(item.brand, $event)"
            @auxclick="handleBrandRegisterClick(item.brand, $event)"
          >
            前往官方入口
          </a>
        </div>
      </article>
    </div>

    <footer class="ttr-ctx-foot">
      <span>资料来源：{{ ranking.sources.join('；') }}。商业合作入口已使用 sponsored 标注，不替代本地宽带实测。</span>
    </footer>
  </section>
</template>

<style scoped>
.ttr-ctx-rank {
  padding: 24px;
  border-radius: var(--radius-card);
  margin: 28px 0;
}

.ttr-ctx-eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.ttr-ctx-date {
  font-size: 12.5px;
  color: var(--text-muted);
}

.ttr-ctx-title {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 21px !important;
  color: var(--text-primary);
}

.ttr-ctx-sub {
  margin: 6px 0 14px;
  font-size: 14px;
  color: var(--text-secondary);
}

.ttr-ctx-criteria {
  padding: 12px 16px;
  border-radius: 14px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-subtle);
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 18px;
}

.ttr-ctx-criteria ul {
  margin: 6px 0 0;
  padding-left: 18px;
}

.ttr-ctx-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ttr-ctx-card {
  padding: 18px 20px;
  border-radius: var(--radius-brand);
}

.ttr-ctx-card.is-featured {
  border-color: rgba(91, 141, 239, 0.35);
  background: linear-gradient(135deg, rgba(237, 244, 255, 0.62), rgba(255, 255, 255, 0.94));
}

.ttr-ctx-card-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}

.ttr-ctx-card-id {
  display: flex;
  align-items: center;
  gap: 12px;
}

.ttr-ctx-rank-badge {
  font-size: 15px;
  font-weight: 800;
  color: var(--accent-blue);
  background: var(--accent-blue-soft);
  padding: 6px 10px;
  border-radius: 12px;
}

.ttr-ctx-name-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 16.5px;
}

.ttr-ctx-en {
  font-size: 12.5px;
  color: var(--text-muted);
}

.ttr-ctx-highlight {
  font-size: 13px;
  font-weight: 600;
  color: var(--accent-blue-hover);
  margin-top: 2px;
}

.ttr-ctx-reason {
  margin: 12px 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-primary);
}

.ttr-ctx-specs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 14px;
  padding: 12px 14px;
  border-radius: 14px;
  background: var(--bg-secondary);
  margin-bottom: 14px;
  font-size: 12.5px;
}

.ttr-ctx-spec {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ttr-ctx-spec span {
  color: var(--text-muted);
}

.ttr-ctx-spec b {
  color: var(--text-primary);
  font-weight: 600;
}

.ttr-ctx-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.ttr-ctx-actions a {
  padding: 8px 16px;
  font-size: 13px;
}

.ttr-ctx-foot {
  margin-top: 14px;
  font-size: 12px;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .ttr-ctx-rank {
    padding: 16px;
  }
  .ttr-ctx-specs {
    grid-template-columns: 1fr;
  }
  .ttr-ctx-actions a {
    flex: 1 1 120px;
  }
}
</style>
