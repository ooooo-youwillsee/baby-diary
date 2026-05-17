<script setup>
import { computed, watch } from "vue";
import { RouterView, useRoute, useRouter } from "vue-router";
import AppTopbar from "./components/AppTopbar.vue";
import BottomTabs from "./components/BottomTabs.vue";
import SaveDialog from "./components/SaveDialog.vue";
import { useBabyDiary } from "./composables/useBabyDiary";
import { useDialog } from "./composables/useDialog";
import { usePwaInstall } from "./composables/usePwaInstall";
import { menuItems } from "./constants/app";

const { dialog, showDialog, closeDialog } = useDialog();
const { canInstall, installApp } = usePwaInstall(showDialog);
const diary = useBabyDiary(showDialog);
const route = useRoute();
const router = useRouter();

const activeMenu = computed(() => String(route.name || "overview"));
const activeMenuItem = computed(() => menuItems.find((item) => item.key === activeMenu.value) || menuItems[0]);

watch(
  activeMenu,
  (key) => {
    diary.switchMenu(key);
  },
  { immediate: true }
);

function switchMenu(key) {
  diary.switchMenu(key);
  router.push({ name: key });
}

function startRecord(type) {
  diary.startRecord(type);
  router.push({ name: "records" });
}

function editRecord(record) {
  diary.editRecord(record);
  router.push({ name: "records" });
}

async function saveRecord(files) {
  await diary.saveRecord(files);
  router.push({ name: "timeline" });
}
</script>

<template>
  <div class="app-shell">
    <AppTopbar :active-menu-item="activeMenuItem" :can-install="canInstall" @install="installApp" />

    <main class="content-shell">
      <RouterView v-slot="{ Component }">
        <component
          :is="Component"
          v-if="activeMenu === 'overview'"
          :profile="diary.profile.value"
          :dashboard="diary.dashboard.value"
          :recent-records="diary.recentRecords.value"
          @start-record="startRecord"
          @switch-menu="switchMenu"
        />
        <component
          :is="Component"
          v-else-if="activeMenu === 'records'"
          :form="diary.form.value"
          :is-busy="diary.isBusy.value"
          :is-editing="diary.isEditing.value"
          @save-record="saveRecord"
          @cancel-edit="diary.cancelEdit"
        />
        <component
          :is="Component"
          v-else-if="activeMenu === 'timeline'"
          v-model:active-type="diary.activeType.value"
          v-model:keyword="diary.keyword.value"
          :records="diary.filteredRecords.value"
          :describe-record="diary.describeRecord"
          @edit-record="editRecord"
          @remove-record="diary.removeRecord"
        />
        <component
          :is="Component"
          v-else-if="activeMenu === 'stats'"
          :dashboard="diary.dashboard.value"
          :latest-growth="diary.latestGrowth.value"
          :type-stats="diary.typeStats.value"
          :month-summary="diary.monthSummary.value"
        />
        <component
          :is="Component"
          v-else-if="activeMenu === 'profile'"
          v-model:import-mode="diary.importMode.value"
          :profile="diary.profile.value"
          :import-report="diary.importReport.value"
          :is-busy="diary.isBusy.value"
          @save-profile="diary.saveProfile"
          @export-zip="diary.exportZip"
          @export-csv="diary.exportCsv"
          @import-file="diary.importFile"
        />
      </RouterView>
    </main>

    <BottomTabs :items="menuItems" :active-menu="activeMenu" @switch-menu="switchMenu" />
    <SaveDialog :dialog="dialog" @close="closeDialog" />
  </div>
</template>
