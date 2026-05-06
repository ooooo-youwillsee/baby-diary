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
    <article class="baby-hero">
      <div class="avatar">{{ (profile.name || "宝").slice(0, 1) }}</div>
      <div>
        <p class="eyebrow">宝宝成长记录</p>
        <h2>{{ profile.name || "小宝贝" }}</h2>
        <p>{{ profile.birthday ? `生日 ${profile.birthday}` : "记录照片、视频和每天的小变化" }}</p>
      </div>
    </article>

    <div class="quick-record-grid">
      <button v-for="type in recordTypes" :key="type.value" type="button" @click="$emit('start-record', type.value)">
        <span>{{ type.label.slice(0, 1) }}</span>
        <strong>{{ type.label }}</strong>
      </button>
    </div>

    <StatsGrid :items="dashboard" />

    <article class="panel">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Timeline</p>
          <h3>最近记录</h3>
        </div>
        <button class="ghost-button" type="button" @click="$emit('switch-menu', 'timeline')">全部</button>
      </div>
      <RecordList
        :records="recentRecords"
        empty-text="还没有记录，先写下今天的第一件小事。"
        compact
      />
    </article>
  </section>
</template>
