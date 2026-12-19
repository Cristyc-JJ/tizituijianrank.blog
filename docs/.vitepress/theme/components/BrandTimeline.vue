<script setup lang="ts">
export interface TimelineEvent {
  date: string;
  tag: string;
  title: string;
  summary: string;
  brandHref?: string;
}

defineProps<{
  events: TimelineEvent[];
}>();
</script>

<template>
  <div class="ttr-timeline">
    <div v-for="(ev, idx) in events" :key="idx" class="ttr-tl-item">
      <div class="ttr-tl-dot" aria-hidden="true"></div>
      <div class="ttr-tl-card glass-card">
        <div class="ttr-tl-meta">
          <span class="ttr-badge ttr-badge-blue">{{ ev.tag }}</span>
          <time class="ttr-tl-date">{{ ev.date }}</time>
        </div>
        <h3 class="ttr-tl-title">{{ ev.title }}</h3>
        <p class="ttr-tl-summary">{{ ev.summary }}</p>
        <a v-if="ev.brandHref" :href="ev.brandHref" class="ttr-tl-link">查看关联档案 →</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ttr-timeline {
  position: relative;
  padding-left: 24px;
  border-left: 2px solid rgba(91, 141, 239, 0.22);
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin: 22px 0;
}

.ttr-tl-item {
  position: relative;
}

.ttr-tl-dot {
  position: absolute;
  left: -31px;
  top: 20px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--accent-blue);
  border: 3px solid #ffffff;
  box-shadow: 0 0 0 2px rgba(91, 141, 239, 0.25);
}

.ttr-tl-card {
  padding: 18px 20px;
}

.ttr-tl-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.ttr-tl-date {
  font-size: 12.5px;
  color: var(--text-muted);
}

.ttr-tl-title {
  margin: 0 0 6px !important;
  font-size: 16.5px !important;
}

.ttr-tl-summary {
  margin: 0 0 8px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--text-secondary);
}

.ttr-tl-link {
  font-size: 13px;
  font-weight: 600;
  color: var(--accent-blue);
}
</style>
