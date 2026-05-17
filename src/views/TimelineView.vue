<script setup>
import { recordTypes } from "../constants/app";
import RecordList from "../components/RecordList.vue";

defineProps({
  activeType: {
    type: String,
    required: true
  },
  keyword: {
    type: String,
    required: true
  },
  records: {
    type: Array,
    required: true
  },
  describeRecord: {
    type: Function,
    required: true
  }
});

defineEmits(["update:activeType", "update:keyword", "edit-record", "remove-record"]);
</script>

<template>
  <section class="view-stack">
    <div class="panel timeline-filter">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Search</p>
          <h3>筛选记录</h3>
        </div>
      </div>

      <van-search
        :model-value="keyword"
        shape="round"
        placeholder="搜索记录"
        @update:model-value="$emit('update:keyword', $event)"
      />

      <van-tabs
        :active="activeType"
        shrink
        swipeable
        class="record-tabs"
        @update:active="$emit('update:activeType', $event)"
      >
        <van-tab title="全部" name="all" />
        <van-tab v-for="type in recordTypes" :key="type.value" :title="type.label" :name="type.value" />
      </van-tabs>
    </div>

    <RecordList
      :records="records"
      :describe-record="describeRecord"
      show-actions
      @edit="$emit('edit-record', $event)"
      @remove="$emit('remove-record', $event)"
    />
  </section>
</template>
