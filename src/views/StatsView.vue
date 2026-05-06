<script setup>
import StatsGrid from "../components/StatsGrid.vue";

defineProps({
  dashboard: {
    type: Array,
    required: true
  },
  latestGrowth: {
    type: Object,
    default: null
  },
  typeStats: {
    type: Array,
    required: true
  },
  monthSummary: {
    type: Array,
    required: true
  }
});
</script>

<template>
  <section class="view-stack">
    <StatsGrid :items="dashboard" />
    <div class="overview-grid">
      <article class="panel">
        <p class="eyebrow">Growth</p>
        <h3>最新成长</h3>
        <p v-if="latestGrowth" class="metric-line">
          {{ latestGrowth.meta.height || "-" }} cm / {{ latestGrowth.meta.weight || "-" }} kg / 头围 {{ latestGrowth.meta.head || "-" }} cm
        </p>
        <p v-else class="muted">还没有成长记录</p>
      </article>
      <article class="panel">
        <p class="eyebrow">Types</p>
        <h3>分类统计</h3>
        <ul class="mini-list">
          <li v-for="item in typeStats" :key="item.label"><span>{{ item.label }}</span><strong>{{ item.count }} 条</strong></li>
        </ul>
      </article>
      <article class="panel wide">
        <p class="eyebrow">Monthly</p>
        <h3>月度摘要</h3>
        <ul class="mini-list">
          <li v-for="[month, count] in monthSummary" :key="month"><span>{{ month }}</span><strong>{{ count }} 条</strong></li>
          <li v-if="monthSummary.length === 0" class="muted">暂无记录</li>
        </ul>
      </article>
    </div>
  </section>
</template>
