<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { nextTick, onMounted, ref, watch } from 'vue';
import EdgeNodePromotion from './components/EdgeNodePromotion.vue';
import ReadingProgress from './components/ReadingProgress.vue';
import BackToTop from './components/BackToTop.vue';

const { Layout } = DefaultTheme;
const { frontmatter, page } = useData();

const fontScale = ref<'sm' | 'md' | 'lg'>('md');
const readingMinutes = ref<number>(5);

function setFontScale(scale: 'sm' | 'md' | 'lg') {
  fontScale.value = scale;
  const map = { sm: '15.5px', md: '16.5px', lg: '18px' };
  document.documentElement.style.setProperty('--ttr-doc-font-size', map[scale]);
}

function calcReadingTime() {
  nextTick(() => {
    const el = document.querySelector('.vp-doc');
    const text = el?.textContent || '';
    const cnCount = (text.match(/[\u4e00-\u9fa5]/g) || []).length;
    readingMinutes.value = Math.max(1, Math.ceil(cnCount / 400));
  });
}

onMounted(calcReadingTime);
watch(() => page.value.relativePath, calcReadingTime);
</script>

<template>
  <ReadingProgress />
  <Layout>
    <template #doc-before>
      <div v-if="frontmatter.layout !== 'home' && frontmatter.updatedAt" class="ttr-article-meta">
        <div class="ttr-article-meta-left">
          <span v-if="frontmatter.category" class="ttr-badge ttr-badge-blue">{{ frontmatter.category }}</span>
          <span>最近核验：<strong>{{ frontmatter.updatedAt }}</strong></span>
          <span>· 预计阅读：<strong>{{ readingMinutes }} 分钟</strong></span>
          <span v-if="frontmatter.primaryKeyword">· 核心词：{{ frontmatter.primaryKeyword }}</span>
        </div>
        <div class="ttr-font-controls" aria-label="正文字号调节">
          <button type="button" class="ttr-font-btn" :class="{ active: fontScale === 'sm' }" @click="setFontScale('sm')">紧凑</button>
          <button type="button" class="ttr-font-btn" :class="{ active: fontScale === 'md' }" @click="setFontScale('md')">标准</button>
          <button type="button" class="ttr-font-btn" :class="{ active: fontScale === 'lg' }" @click="setFontScale('lg')">大号</button>
        </div>
      </div>
    </template>

    <template #aside-outline-after>
      <EdgeNodePromotion v-if="frontmatter.layout !== 'home' && frontmatter.showPromo !== false" variant="sidebar" />
    </template>

    <template #doc-after>
      <EdgeNodePromotion v-if="frontmatter.layout !== 'home' && frontmatter.showPromo !== false" variant="footer" />
    </template>
  </Layout>
  <BackToTop />
</template>
