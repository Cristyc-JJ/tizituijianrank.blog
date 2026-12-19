<script setup lang="ts">
withDefaults(defineProps<{
  label?: string;
}>(), {
  label: '核心要点'
});
</script>

<template>
  <section class="ttr-answer-first" aria-label="核心结论摘要">
    <div class="ttr-answer-first-title">{{ label }}</div>
    <div class="ttr-answer-first-body">
      <slot />
    </div>
  </section>
</template>
