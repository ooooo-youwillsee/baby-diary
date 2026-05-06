<script setup>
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

defineEmits(["save-profile", "export-zip", "export-csv", "import-file", "update:importMode"]);
</script>

<template>
  <section class="view-stack">
    <article class="panel" aria-labelledby="profileTitle">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Profile</p>
          <h3 id="profileTitle">宝宝档案</h3>
        </div>
        <button class="ghost-button" type="button" @click="$emit('save-profile')">保存</button>
      </div>
      <div class="profile-grid">
        <label>姓名<input v-model="profile.name" type="text" /></label>
        <label>昵称<input v-model="profile.nickname" type="text" /></label>
        <label>生日<input v-model="profile.birthday" type="date" /></label>
        <label>性别<input v-model="profile.gender" type="text" /></label>
      </div>
      <label>备注<textarea v-model="profile.notes" rows="3" /></label>
    </article>

    <article class="panel" aria-labelledby="toolsTitle">
      <div class="section-heading">
        <div>
          <p class="eyebrow">Backup</p>
          <h3 id="toolsTitle">数据备份</h3>
        </div>
      </div>
      <div class="tool-row">
        <button class="primary-button" type="button" :disabled="isBusy" @click="$emit('export-zip')">导出 ZIP</button>
        <button class="ghost-button" type="button" :disabled="isBusy" @click="$emit('export-csv')">导出 CSV</button>
      </div>
      <div class="import-box">
        <label>导入方式
          <select :value="importMode" @change="$emit('update:importMode', $event.target.value)">
            <option value="merge">合并导入</option>
            <option value="replace">覆盖恢复</option>
          </select>
        </label>
        <label>选择 ZIP 或 CSV
          <input type="file" accept=".zip,.csv,text/csv,application/zip" @change="$emit('import-file', $event)" />
        </label>
      </div>
      <p v-if="importReport" class="report">{{ importReport }}</p>
    </article>
  </section>
</template>
