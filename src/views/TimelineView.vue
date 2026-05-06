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
    <div class="panel">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Search</p>
          <h3>筛选记录</h3>
        </div>
        <input
          :value="keyword"
          class="search-input"
          type="search"
          placeholder="搜索记录"
          @input="$emit('update:keyword', $event.target.value)"
        />
      </div>
      <nav class="tabs" aria-label="记录筛选">
        <button type="button" :class="{ active: activeType === 'all' }" @click="$emit('update:activeType', 'all')">全部</button>
        <button
          v-for="type in recordTypes"
          :key="type.value"
          type="button"
          :class="{ active: activeType === type.value }"
          @click="$emit('update:activeType', type.value)"
        >
          {{ type.label }}
        </button>
      </nav>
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
