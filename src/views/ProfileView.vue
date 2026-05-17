<script setup>
import { ref } from "vue";

defineProps({
  profile: {
    type: Object,
    required: true
  },
  importMode: {
    type: String,
    required: true
  },
  importReport: {
    type: String,
    required: true
  },
  isBusy: {
    type: Boolean,
    required: true
  }
});

const emit = defineEmits(["save-profile", "export-zip", "export-csv", "import-file", "update:importMode"]);
const importFiles = ref([]);

function afterRead(item) {
  emit("import-file", { target: { files: [item.file], value: "" } });
  importFiles.value = [];
}
</script>

<template>
  <section class="view-stack">
    <van-cell-group inset class="panel" aria-labelledby="profileTitle">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Profile</p>
          <h3 id="profileTitle">宝宝档案</h3>
        </div>
        <van-button plain round type="primary" size="small" icon="success" @click="$emit('save-profile')">保存</van-button>
      </div>
      <van-field v-model="profile.name" label="姓名" />
      <van-field v-model="profile.nickname" label="昵称" />
      <van-field v-model="profile.birthday" label="生日" type="date" />
      <van-field v-model="profile.gender" label="性别" />
      <van-field v-model="profile.notes" label="备注" type="textarea" rows="3" autosize />
    </van-cell-group>

    <van-cell-group inset class="panel" aria-labelledby="toolsTitle">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Backup</p>
          <h3 id="toolsTitle">数据备份</h3>
        </div>
      </div>
      <div class="tool-row">
        <van-button round type="primary" icon="down" :loading="isBusy" @click="$emit('export-zip')">导出 ZIP</van-button>
        <van-button round plain type="primary" icon="description-o" :disabled="isBusy" @click="$emit('export-csv')">导出 CSV</van-button>
      </div>
      <van-field name="importMode" label="导入方式">
        <template #input>
          <van-radio-group :model-value="importMode" direction="horizontal" @update:model-value="$emit('update:importMode', $event)">
            <van-radio name="merge">合并导入</van-radio>
            <van-radio name="replace">覆盖恢复</van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field label="导入文件">
        <template #input>
          <van-uploader
            v-model="importFiles"
            accept=".zip,.csv,text/csv,application/zip"
            :max-count="1"
            :disabled="isBusy"
            :after-read="afterRead"
          />
        </template>
      </van-field>
      <van-notice-bar v-if="importReport" wrapable :scrollable="false" color="#2d7fa5" background="#e7f6fc">
        {{ importReport }}
      </van-notice-bar>
    </van-cell-group>
  </section>
</template>
