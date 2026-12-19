<script setup lang="ts">
defineProps<{
  links: { title: string; href: string; tag?: string }[];
}>();
</script>

<template>
  <section class="ttr-related glass-surface" aria-label="相关阅读推荐">
    <h3 class="ttr-related-title">延伸阅读与相关内链</h3>
    <div class="ttr-grid-2">
      <a v-for="l in links" :key="l.href" :href="l.href" class="ttr-related-item">
        <span v-if="l.tag" class="ttr-badge ttr-badge-blue">{{ l.tag }}</span>
        <span>{{ l.title }}</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.ttr-related {
  padding: 20px;
  border-radius: var(--radius-card);
  margin-top: 32px;
}

.ttr-related-title {
  margin: 0 0 14px !important;
  font-size: 16px !important;
}

.ttr-related-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary) !important;
  font-size: 13.5px;
  font-weight: 500;
  text-decoration: none !important;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.ttr-related-item:hover {
  border-color: var(--border-hover);
  background: var(--accent-blue-soft);
}
</style>
