<script setup>
import { computed } from "vue";
import AppTopbar from "./components/AppTopbar.vue";
import BottomTabs from "./components/BottomTabs.vue";
import SaveDialog from "./components/SaveDialog.vue";
import { useBabyDiary } from "./composables/useBabyDiary";
import { useDialog } from "./composables/useDialog";
import { usePwaInstall } from "./composables/usePwaInstall";
import { menuItems } from "./constants/app";
import OverviewView from "./views/OverviewView.vue";
import ProfileView from "./views/ProfileView.vue";
import RecordsView from "./views/RecordsView.vue";
import StatsView from "./views/StatsView.vue";
import TimelineView from "./views/TimelineView.vue";

const { dialog, showDialog, closeDialog } = useDialog();
const { canInstall, installApp } = usePwaInstall(showDialog);
const diary = useBabyDiary(showDialog);

const activeMenuItem = computed(() => menuItems.find((item) => item.key === diary.activeMenu.value) || menuItems[0]);
</script>

<template>
  <div class="app-shell">
    <AppTopbar :active-menu-item="activeMenuItem" :can-install="canInstall" @install="installApp" />

    <main class="content-shell">
      <OverviewView
        v-if="diary.activeMenu.value === 'overview'"
        :profile="diary.profile.value"
        :dashboard="diary.dashboard.value"
        :recent-records="diary.recentRecords.value"
        @start-record="diary.startRecord"
        @switch-menu="diary.switchMenu"
      />

      <RecordsView
        v-if="diary.activeMenu.value === 'records'"
        :form="diary.form.value"
        :is-busy="diary.isBusy.value"
        :is-editing="diary.isEditing.value"
        @save-record="diary.saveRecord"
        @cancel-edit="diary.cancelEdit"
      />

      <TimelineView
        v-if="diary.activeMenu.value === 'timeline'"
        v-model:active-type="diary.activeType.value"
        v-model:keyword="diary.keyword.value"
        :records="diary.filteredRecords.value"
        :describe-record="diary.describeRecord"
        @edit-record="diary.editRecord"
        @remove-record="diary.removeRecord"
      />

      <StatsView
        v-if="diary.activeMenu.value === 'stats'"
        :dashboard="diary.dashboard.value"
        :latest-growth="diary.latestGrowth.value"
        :type-stats="diary.typeStats.value"
        :month-summary="diary.monthSummary.value"
      />

      <ProfileView
        v-if="diary.activeMenu.value === 'profile'"
        v-model:import-mode="diary.importMode.value"
        :profile="diary.profile.value"
        :import-report="diary.importReport.value"
        :is-busy="diary.isBusy.value"
        @save-profile="diary.saveProfile"
        @export-zip="diary.exportZip"
        @export-csv="diary.exportCsv"
        @import-file="diary.importFile"
      />
    </main>

    <BottomTabs :items="menuItems" :active-menu="diary.activeMenu.value" @switch-menu="diary.switchMenu" />
    <SaveDialog :dialog="dialog" @close="closeDialog" />
  </div>
</template>
