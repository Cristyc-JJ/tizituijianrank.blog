<script setup lang="ts">
defineProps<{
  term: string;
  badge?: string;
  summary: string;
  points?: string[];
}>();
</script>

<template>
  <article class="ttr-kcard glass-card">
    <div class="ttr-kcard-head">
      <h4 class="ttr-kcard-title">{{ term }}</h4>
      <span v-if="badge" class="ttr-badge ttr-badge-blue">{{ badge }}</span>
    </div>
    <p class="ttr-kcard-desc">{{ summary }}</p>
    <ul v-if="points && points.length" class="ttr-kcard-list">
      <li v-for="(p, i) in points" :key="i">{{ p }}</li>
    </ul>
  </article>
</template>

<style scoped>
.ttr-kcard {
  padding: 20px 22px;
  margin: 18px 0;
}

.ttr-kcard-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
}

.ttr-kcard-title {
  margin: 0 !important;
  font-size: 17px !important;
  color: var(--text-primary);
}

.ttr-kcard-desc {
  margin: 0 !important;
  font-size: 14.5px !important;
  line-height: 1.75 !important;
  color: var(--text-secondary) !important;
}

.ttr-kcard-list {
  margin: 12px 0 0 !important;
  padding-left: 18px;
}

.ttr-kcard-list li {
  font-size: 14px !important;
  margin: 6px 0 !important;
}
</style>
