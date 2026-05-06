<script setup>
import { typeLabelMap } from "../constants/app";
import { formatDate } from "../utils/date";

defineProps({
  records: {
    type: Array,
    required: true
  },
  emptyText: {
    type: String,
    default: "还没有匹配的记录。"
  },
  compact: {
    type: Boolean,
    default: false
  },
  showActions: {
    type: Boolean,
    default: false
  },
  describeRecord: {
    type: Function,
    default: null
  }
});

defineEmits(["edit", "remove"]);
</script>

<template>
  <ol class="entries" :class="{ compact }">
    <li v-if="records.length === 0" class="empty">{{ emptyText }}</li>
    <li v-for="record in records" :key="record.id" class="entry">
      <div class="entry-head">
        <div>
          <span>{{ formatDate(record.dateTime) }}</span>
          <strong>{{ record.title }}</strong>
        </div>
        <em>{{ typeLabelMap[record.type] }}</em>
      </div>
      <p v-if="describeRecord" class="meta">{{ describeRecord(record) }}</p>
      <p>{{ record.note }}</p>
      <p v-if="record.mediaIds?.length" class="meta">附件 {{ record.mediaIds.length }} 个，已随 ZIP 备份。</p>
      <div v-if="showActions" class="entry-actions">
        <button class="text-button" type="button" @click="$emit('edit', record)">编辑</button>
        <button class="text-button danger" type="button" @click="$emit('remove', record)">删除</button>
      </div>
    </li>
  </ol>
</template>
