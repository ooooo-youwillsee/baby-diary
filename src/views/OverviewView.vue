<script setup>
import { recordTypes } from "../constants/app";
import RecordList from "../components/RecordList.vue";
import StatsGrid from "../components/StatsGrid.vue";

defineProps({
  profile: {
    type: Object,
    required: true
  },
  dashboard: {
    type: Array,
    required: true
  },
  recentRecords: {
    type: Array,
    required: true
  }
});

defineEmits(["start-record", "switch-menu"]);
</script>

<template>
  <section class="view-stack">
    <van-cell-group inset class="baby-hero">
      <van-cell center :title="profile.name || '小宝贝'" :label="profile.birthday ? `生日 ${profile.birthday}` : '记录照片、视频和每天的小变化'">
        <template #icon>
          <van-image round width="62" height="62" fit="cover" class="avatar">
            <template #error>{{ (profile.name || "宝").slice(0, 1) }}</template>
            <template #loading>{{ (profile.name || "宝").slice(0, 1) }}</template>
          </van-image>
        </template>
        <template #title>
          <p class="eyebrow">宝宝成长记录</p>
          <h2>{{ profile.name || "小宝贝" }}</h2>
        </template>
      </van-cell>
    </van-cell-group>

    <van-grid :column-num="4" :border="false" :gutter="10" class="quick-record-grid">
      <van-grid-item v-for="type in recordTypes" :key="type.value" clickable @click="$emit('start-record', type.value)">
        <template #icon>
          <span>{{ type.label.slice(0, 1) }}</span>
        </template>
        <template #text>
          <strong>{{ type.label }}</strong>
        </template>
      </van-grid-item>
    </van-grid>

    <StatsGrid :items="dashboard" />

    <van-cell-group inset class="panel">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Timeline</p>
          <h3>最近记录</h3>
        </div>
        <van-button plain round type="primary" size="small" icon="arrow" @click="$emit('switch-menu', 'timeline')">全部</van-button>
      </div>
      <RecordList
        :records="recentRecords"
        empty-text="还没有记录，先写下今天的第一件小事。"
        compact
      />
    </van-cell-group>
  </section>
</template>
