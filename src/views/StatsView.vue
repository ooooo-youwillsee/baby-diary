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
      <van-cell-group inset class="panel">
        <van-cell>
          <template #title>
            <p class="eyebrow">Growth</p>
            <h3>最新成长</h3>
          </template>
          <template #label>
            <p v-if="latestGrowth" class="metric-line">
              {{ latestGrowth.meta.height || "-" }} cm / {{ latestGrowth.meta.weight || "-" }} kg / 头围 {{ latestGrowth.meta.head || "-" }} cm
            </p>
            <van-empty v-else image-size="64" description="还没有成长记录" />
          </template>
        </van-cell>
      </van-cell-group>

      <van-cell-group inset class="panel">
        <van-cell title="分类统计" label="Types" />
        <van-cell v-for="item in typeStats" :key="item.label" :title="item.label" :value="`${item.count} 条`" />
      </van-cell-group>

      <van-cell-group inset class="panel wide">
        <van-cell title="月度摘要" label="Monthly" />
        <van-cell v-for="[month, count] in monthSummary" :key="month" :title="month" :value="`${count} 条`" />
        <van-empty v-if="monthSummary.length === 0" image-size="64" description="暂无记录" />
      </van-cell-group>
    </div>
  </section>
</template>
