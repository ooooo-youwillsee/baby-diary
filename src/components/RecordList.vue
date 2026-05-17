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
  <van-empty v-if="records.length === 0" class="empty" :description="emptyText" />
  <div v-else class="entries" :class="{ compact }">
    <van-cell-group
      v-for="record in records"
      :key="record.id"
      inset
      class="entry"
    >
      <van-cell :title="record.title" :label="formatDate(record.dateTime)">
        <template #value>
          <van-tag type="primary" plain>{{ typeLabelMap[record.type] }}</van-tag>
        </template>
      </van-cell>
      <van-cell v-if="describeRecord" :label="describeRecord(record)" />
      <van-cell v-if="record.note" :label="record.note" />
      <van-cell v-if="record.mediaIds?.length" :label="`附件 ${record.mediaIds.length} 个，已随 ZIP 备份。`" />
      <van-cell v-if="showActions">
        <template #title>
          <div class="entry-actions">
            <van-button size="small" plain type="primary" icon="edit" @click="$emit('edit', record)">编辑</van-button>
            <van-button size="small" plain type="danger" icon="delete-o" @click="$emit('remove', record)">删除</van-button>
          </div>
        </template>
      </van-cell>
    </van-cell-group>
  </div>
</template>
