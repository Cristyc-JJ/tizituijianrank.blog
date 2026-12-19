<script setup lang="ts">
import { computed, ref } from 'vue';
import { brandsData, formatPrice } from '../data/brands';

const query = ref('');

const quickPages = [
  { title: '2026 梯子推荐：年度主流机场与梯子服务整理', url: '/recommend/2026', tag: '梯子推荐' },
  { title: '2027 梯子推荐：新年度品牌选择与套餐核对指南', url: '/recommend/2027', tag: '梯子推荐' },
  { title: '梯子推荐综合排行榜（12 家品牌）', url: '/ranking/', tag: '排行榜' },
  { title: '品牌套餐横向对比工具', url: '/compare/', tag: '对比工具' },
  { title: 'Clash Verge Rev 完整安装与使用指南', url: '/clients/clash-verge-rev', tag: '客户端' },
  { title: 'Shadowrocket 小火箭订阅导入教程', url: '/clients/shadowrocket', tag: '客户端' },
  { title: 'ChatGPT 网络连接失败如何排查', url: '/ai/chatgpt', tag: 'AI 指南' },
  { title: '直连、中转、BGP、IEPL 和 IPLC 有什么区别', url: '/knowledge/line-types', tag: '网络科普' },
  { title: '节点全部超时应该如何排查', url: '/troubleshooting/all-timeout', tag: '故障排查' },
  { title: '常见 FAQ 问题库', url: '/faq/', tag: 'FAQ' }
];

const matchedBrands = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return brandsData.slice(0, 4);
  return brandsData.filter(
    (b) =>
      b.name.toLowerCase().includes(q) ||
      b.englishName.toLowerCase().includes(q) ||
      b.positioning.toLowerCase().includes(q)
  );
});

const matchedPages = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return quickPages.slice(0, 6);
  return quickPages.filter(
    (p) => p.title.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q)
  );
});
</script>

<template>
  <div class="ttr-search-box glass-surface">
    <div class="ttr-search-input-wrap">
      <input
        v-model="query"
        type="search"
        class="ttr-search-input"
        placeholder="搜索机场品牌、客户端教程、AI 网络或排障关键词（如：边缘节点、Clash、ChatGPT、IPLC）…"
        aria-label="站内品牌与指南搜索"
      />
    </div>

    <div class="ttr-search-results">
      <div>
        <div class="ttr-search-group-title">匹配品牌档案</div>
        <div class="ttr-search-brand-list">
          <a
            v-for="b in matchedBrands"
            :key="b.id"
            :href="`/brands/${b.id}`"
            class="ttr-search-item"
          >
            <img :src="b.logo" :alt="b.name" width="28" height="28" style="border-radius:8px;object-fit:contain;" />
            <div>
              <div class="ttr-search-item-title">{{ b.name }}</div>
              <div class="ttr-search-item-sub">月付起 {{ formatPrice(b.startingMonthlyPrice) }} · {{ b.plansStatus }}</div>
            </div>
          </a>
        </div>
      </div>

      <div>
        <div class="ttr-search-group-title">直达专栏与教程</div>
        <div class="ttr-search-page-list">
          <a v-for="p in matchedPages" :key="p.url" :href="p.url" class="ttr-search-item">
            <span class="ttr-badge ttr-badge-blue">{{ p.tag }}</span>
            <span class="ttr-search-item-title">{{ p.title }}</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ttr-search-box {
  padding: 20px;
  border-radius: var(--radius-card);
}

.ttr-search-input {
  width: 100%;
  padding: 13px 16px;
  border-radius: var(--radius-search);
  border: 1px solid var(--border-subtle);
  background: #ffffff;
  color: var(--text-primary);
  font-size: 14.5px;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.ttr-search-input:focus {
  border-color: var(--accent-blue);
  box-shadow: 0 0 0 3px rgba(91, 141, 239, 0.14);
}

.ttr-search-results {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
  margin-top: 16px;
}

.ttr-search-group-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-muted);
  margin-bottom: 8px;
  text-transform: uppercase;
}

.ttr-search-brand-list,
.ttr-search-page-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ttr-search-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid var(--border-subtle);
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.ttr-search-item:hover {
  border-color: var(--border-hover);
  background: var(--accent-blue-soft);
}

.ttr-search-item-title {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--text-primary);
}

.ttr-search-item-sub {
  font-size: 12px;
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .ttr-search-results {
    grid-template-columns: 1fr;
  }
}
</style>
