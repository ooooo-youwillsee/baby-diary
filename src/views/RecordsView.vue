<script setup>
import { ref } from "vue";
import { recordTypes } from "../constants/app";

defineProps({
  form: {
    type: Object,
    required: true
  },
  isBusy: {
    type: Boolean,
    required: true
  },
  isEditing: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(["save-record", "cancel-edit"]);
const filePicker = ref(null);

function submitRecord() {
  emit("save-record", Array.from(filePicker.value?.files || []));
  if (filePicker.value) filePicker.value.value = "";
}
</script>

<template>
  <section class="panel" aria-labelledby="composerTitle">
    <div class="section-heading">
      <div>
        <p class="eyebrow">Capture</p>
        <h3 id="composerTitle">{{ isEditing ? "编辑记录" : "新增记录" }}</h3>
      </div>
      <select v-model="form.type" class="compact-select" aria-label="记录类型">
        <option v-for="type in recordTypes" :key="type.value" :value="type.value">{{ type.label }}</option>
      </select>
    </div>

    <form @submit.prevent="submitRecord">
      <div class="form-grid">
        <label>时间<input v-model="form.dateTime" type="datetime-local" required /></label>
        <label>标题<input v-model="form.title" type="text" placeholder="可不填，默认使用记录类型" /></label>
      </div>

      <div class="dynamic-fields">
        <label v-if="form.type === 'diary' || form.type === 'milestone'">标签<input v-model="form.tags" type="text" placeholder="成长,第一次" /></label>
        <label v-if="form.type === 'diary'">心情<input v-model="form.mood" type="text" /></label>
        <label v-if="form.type === 'feeding'">数量<input v-model="form.amount" type="number" min="0" step="0.1" /></label>
        <label v-if="form.type === 'feeding'">单位<input v-model="form.unit" type="text" /></label>
        <label v-if="form.type === 'sleep'">开始<input v-model="form.startTime" type="time" /></label>
        <label v-if="form.type === 'sleep'">结束<input v-model="form.endTime" type="time" /></label>
        <label v-if="form.type === 'diaper'">类型<select v-model="form.diaperKind"><option>小便</option><option>大便</option><option>混合</option></select></label>
        <label v-if="form.type === 'diaper'">状态<input v-model="form.state" type="text" placeholder="颜色、形态或备注" /></label>
        <label v-if="form.type === 'health'">体温<input v-model="form.temperature" type="number" min="30" max="45" step="0.1" /></label>
        <label v-if="form.type === 'health'">用药<input v-model="form.medicine" type="text" /></label>
        <label v-if="form.type === 'growth'">身高 cm<input v-model="form.height" type="number" min="0" step="0.1" /></label>
        <label v-if="form.type === 'growth'">体重 kg<input v-model="form.weight" type="number" min="0" step="0.01" /></label>
        <label v-if="form.type === 'growth'">头围 cm<input v-model="form.head" type="number" min="0" step="0.1" /></label>
        <label v-if="form.type === 'vaccine'">疫苗名称<input v-model="form.vaccineName" type="text" /></label>
        <label v-if="form.type === 'vaccine'">下次提醒<input v-model="form.nextDate" type="date" /></label>
        <label v-if="form.type === 'milestone'">里程碑<input v-model="form.milestoneName" type="text" placeholder="第一次爬行" /></label>
      </div>

      <label>内容<textarea v-model="form.note" rows="4" placeholder="可不填，也可以记录今天发生的小事、喂养情况、睡眠或健康变化" /></label>
      <label>{{ isEditing ? "追加照片/视频/音频" : "照片/视频/音频" }}<input ref="filePicker" type="file" multiple accept="image/*,video/*,audio/*" /></label>
      <div class="form-actions">
        <button class="primary-button" type="submit" :disabled="isBusy">{{ isEditing ? "保存修改" : "保存记录" }}</button>
        <button v-if="isEditing" class="ghost-button" type="button" :disabled="isBusy" @click="$emit('cancel-edit')">取消编辑</button>
      </div>
    </form>
  </section>
</template>
