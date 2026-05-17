<script setup>
defineProps({
  items: {
    type: Array,
    required: true
  }
});
</script>

<template>
  <van-grid :column-num="2" :border="false" :gutter="10" class="stats-grid" aria-label="数据概览">
    <van-grid-item v-for="item in items" :key="item.label" class="stat-card">
      <span>{{ item.label }}</span>
      <strong>{{ item.value }}</strong>
    </van-grid-item>
  </van-grid>
</template>
