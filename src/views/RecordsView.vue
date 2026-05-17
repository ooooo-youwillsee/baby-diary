<script setup>
import { computed, ref } from "vue";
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
const fileList = ref([]);

const typeOptions = computed(() => recordTypes.map((type) => ({ text: type.label, value: type.value })));
const diaperOptions = [
  { text: "小便", value: "小便" },
  { text: "大便", value: "大便" },
  { text: "混合", value: "混合" }
];

function submitRecord() {
  emit(
    "save-record",
    fileList.value.map((item) => item.file).filter(Boolean)
  );
  fileList.value = [];
}
</script>

<template>
  <van-cell-group inset class="panel" aria-labelledby="composerTitle">
    <div class="section-heading">
      <div>
        <p class="eyebrow">Capture</p>
        <h3 id="composerTitle">{{ isEditing ? "编辑记录" : "新增记录" }}</h3>
      </div>
      <van-dropdown-menu class="compact-select">
        <van-dropdown-item v-model="form.type" :options="typeOptions" />
      </van-dropdown-menu>
    </div>

    <van-form class="record-form" @submit="submitRecord">
      <van-field v-model="form.dateTime" name="dateTime" label="时间" type="datetime-local" required />
      <van-field v-model="form.title" name="title" label="标题" placeholder="可不填，默认使用记录类型" />

      <van-field
        v-if="form.type === 'diary' || form.type === 'milestone'"
        v-model="form.tags"
        name="tags"
        label="标签"
        placeholder="成长,第一次"
      />
      <van-field v-if="form.type === 'diary'" v-model="form.mood" name="mood" label="心情" />
      <van-field v-if="form.type === 'feeding'" v-model="form.amount" name="amount" label="数量" type="number" />
      <van-field v-if="form.type === 'feeding'" v-model="form.unit" name="unit" label="单位" />
      <van-field v-if="form.type === 'sleep'" v-model="form.startTime" name="startTime" label="开始" type="time" />
      <van-field v-if="form.type === 'sleep'" v-model="form.endTime" name="endTime" label="结束" type="time" />
      <van-field v-if="form.type === 'diaper'" name="diaperKind" label="类型">
        <template #input>
          <van-radio-group v-model="form.diaperKind" direction="horizontal">
            <van-radio v-for="option in diaperOptions" :key="option.value" :name="option.value">{{ option.text }}</van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field v-if="form.type === 'diaper'" v-model="form.state" name="state" label="状态" placeholder="颜色、形态或备注" />
      <van-field v-if="form.type === 'health'" v-model="form.temperature" name="temperature" label="体温" type="number" />
      <van-field v-if="form.type === 'health'" v-model="form.medicine" name="medicine" label="用药" />
      <van-field v-if="form.type === 'growth'" v-model="form.height" name="height" label="身高 cm" type="number" />
      <van-field v-if="form.type === 'growth'" v-model="form.weight" name="weight" label="体重 kg" type="number" />
      <van-field v-if="form.type === 'growth'" v-model="form.head" name="head" label="头围 cm" type="number" />
      <van-field v-if="form.type === 'vaccine'" v-model="form.vaccineName" name="vaccineName" label="疫苗名称" />
      <van-field v-if="form.type === 'vaccine'" v-model="form.nextDate" name="nextDate" label="下次提醒" type="date" />
      <van-field v-if="form.type === 'milestone'" v-model="form.milestoneName" name="milestoneName" label="里程碑" placeholder="第一次爬行" />
      <van-field
        v-model="form.note"
        name="note"
        label="内容"
        type="textarea"
        rows="4"
        autosize
        placeholder="可不填，也可以记录今天发生的小事、喂养情况、睡眠或健康变化"
      />
      <van-field :label="isEditing ? '追加媒体' : '媒体'">
        <template #input>
          <van-uploader v-model="fileList" multiple accept="image/*,video/*,audio/*" />
        </template>
      </van-field>
      <div class="form-actions">
        <van-button block round type="primary" native-type="submit" :loading="isBusy">
          {{ isEditing ? "保存修改" : "保存记录" }}
        </van-button>
        <van-button v-if="isEditing" block round plain type="primary" :disabled="isBusy" @click="$emit('cancel-edit')">
          取消编辑
        </van-button>
      </div>
    </van-form>
  </van-cell-group>
</template>
