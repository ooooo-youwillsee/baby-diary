import { computed, onMounted, ref } from "vue";
import { fieldLabels, initialProfile, recordTypes, typeLabelMap } from "../constants/app";
import { deleteItem, getAll, getItem, openDatabase, putItem, stores } from "../services/database";
import { exportRecordsCsv, exportZipBackup, importBackupFile } from "../services/backup";
import { toInputDateTime } from "../utils/date";

export function useBabyDiary(showDialog) {
  const activeMenu = ref("overview");
  const activeType = ref("all");
  const keyword = ref("");
  const records = ref([]);
  const mediaFiles = ref([]);
  const profile = ref({ ...initialProfile });
  const importMode = ref("merge");
  const importReport = ref("");
  const isBusy = ref(false);
  const editingRecordId = ref("");
  const form = ref(createEmptyForm());

  const isEditing = computed(() => Boolean(editingRecordId.value));

  const filteredRecords = computed(() => {
    const query = keyword.value.trim().toLowerCase();
    return records.value
      .filter((record) => activeType.value === "all" || record.type === activeType.value)
      .filter((record) => {
        if (!query) return true;
        return [record.note, record.tags, record.title, record.metaText, typeLabelMap[record.type]]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query);
      })
      .sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime));
  });

  const recentRecords = computed(() =>
    [...records.value].sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime)).slice(0, 5)
  );

  const dashboard = computed(() => {
    const today = new Date().toISOString().slice(0, 10);
    return [
      { label: "今日记录", value: records.value.filter((record) => record.dateTime?.startsWith(today)).length },
      { label: "总记录", value: records.value.length },
      { label: "媒体附件", value: mediaFiles.value.length },
      { label: "记录类型", value: new Set(records.value.map((record) => record.type)).size }
    ];
  });

  const typeStats = computed(() =>
    recordTypes.map((type) => ({
      label: type.label,
      count: records.value.filter((record) => record.type === type.value).length
    }))
  );

  const latestGrowth = computed(() =>
    records.value
      .filter((record) => record.type === "growth")
      .sort((a, b) => new Date(b.dateTime) - new Date(a.dateTime))[0]
  );

  const monthSummary = computed(() => {
    const buckets = {};
    records.value.forEach((record) => {
      const month = record.dateTime?.slice(0, 7) || "未日期";
      buckets[month] = (buckets[month] || 0) + 1;
    });
    return Object.entries(buckets).sort(([a], [b]) => b.localeCompare(a)).slice(0, 8);
  });

  async function loadData() {
    records.value = await getAll(stores.records);
    mediaFiles.value = await getAll(stores.media);
    const savedProfile = await getItem(stores.meta, "profile");
    profile.value = savedProfile?.value || { ...initialProfile };
  }

  function switchMenu(key) {
    activeMenu.value = key;
    importReport.value = "";
  }

  function startRecord(type) {
    editingRecordId.value = "";
    form.value = {
      ...createEmptyForm(),
      type,
      dateTime: toInputDateTime(new Date())
    };
    activeMenu.value = "records";
  }

  function editRecord(record) {
    editingRecordId.value = record.id;
    form.value = recordToForm(record);
    activeMenu.value = "records";
  }

  function cancelEdit() {
    editingRecordId.value = "";
    form.value = createEmptyForm();
  }

  async function saveRecord(files = []) {
    isBusy.value = true;
    try {
      if (editingRecordId.value) {
        await updateRecord(files);
      } else {
        await createRecord(files);
      }
      await loadData();
      activeMenu.value = "timeline";
    } finally {
      isBusy.value = false;
    }
  }

  async function createRecord(files) {
    const record = buildRecord(form.value);
    for (const file of files) {
      const media = buildMedia(file);
      record.mediaIds.push(media.id);
      await putItem(stores.media, media);
    }
    await putItem(stores.records, record);
    form.value = createEmptyForm();
    showDialog("保存成功", `已保存一条${typeLabelMap[record.type] || "记录"}。`);
  }

  async function updateRecord(files) {
    const original = records.value.find((record) => record.id === editingRecordId.value);
    if (!original) return;

    const updated = {
      ...buildRecord(form.value),
      id: original.id,
      mediaIds: [...(original.mediaIds || [])],
      createdAt: original.createdAt,
      updatedAt: new Date().toISOString()
    };

    for (const file of files) {
      const media = buildMedia(file);
      updated.mediaIds.push(media.id);
      await putItem(stores.media, media);
    }

    await putItem(stores.records, updated);
    editingRecordId.value = "";
    form.value = createEmptyForm();
    showDialog("保存成功", `已更新这条${typeLabelMap[updated.type] || "记录"}。`);
  }

  async function saveProfile() {
    await putItem(stores.meta, { key: "profile", value: profile.value });
    importReport.value = "宝宝档案已保存";
    showDialog("保存成功", "宝宝档案已保存到本地。");
  }

  async function removeRecord(record) {
    await deleteItem(stores.records, record.id);
    for (const id of record.mediaIds || []) {
      const stillUsed = records.value.some((item) => item.id !== record.id && item.mediaIds?.includes(id));
      if (!stillUsed) await deleteItem(stores.media, id);
    }
    await loadData();
    if (editingRecordId.value === record.id) {
      cancelEdit();
    }
  }

  async function exportZip() {
    isBusy.value = true;
    try {
      await exportZipBackup({
        profile: profile.value,
        records: records.value,
        mediaFiles: mediaFiles.value
      });
    } finally {
      isBusy.value = false;
    }
  }

  function exportCsv() {
    exportRecordsCsv(records.value);
  }

  async function importFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    isBusy.value = true;
    importReport.value = "";
    try {
      importReport.value = await importBackupFile(file, importMode.value, () => toInputDateTime(new Date()));
      await loadData();
    } catch (error) {
      importReport.value = `导入失败：${error.message}`;
    } finally {
      event.target.value = "";
      isBusy.value = false;
    }
  }

  function describeRecord(record) {
    const meta = Object.entries(record.meta || {})
      .map(([key, value]) => `${fieldLabels[key] || key}: ${value}`)
      .join(" / ");
    return meta || "普通记录";
  }

  onMounted(async () => {
    await openDatabase();
    await loadData();
  });

  return {
    activeMenu,
    activeType,
    keyword,
    records,
    mediaFiles,
    profile,
    importMode,
    importReport,
    isBusy,
    isEditing,
    form,
    filteredRecords,
    recentRecords,
    dashboard,
    typeStats,
    latestGrowth,
    monthSummary,
    switchMenu,
    startRecord,
    editRecord,
    cancelEdit,
    saveRecord,
    saveProfile,
    removeRecord,
    exportZip,
    exportCsv,
    importFile,
    describeRecord
  };
}

function createEmptyForm() {
  return {
    type: "diary",
    dateTime: toInputDateTime(new Date()),
    title: "",
    note: "",
    mood: "开心",
    tags: "",
    amount: "",
    unit: "ml",
    startTime: "",
    endTime: "",
    diaperKind: "小便",
    state: "",
    temperature: "",
    medicine: "",
    height: "",
    weight: "",
    head: "",
    vaccineName: "",
    nextDate: "",
    milestoneName: ""
  };
}

function buildRecord(data) {
  const type = recordTypes.find((item) => item.value === data.type);
  const meta = {};
  type.fields.forEach((field) => {
    if (data[field]) meta[field] = data[field];
  });

  return {
    id: crypto.randomUUID(),
    type: data.type,
    dateTime: data.dateTime,
    title: data.title.trim() || type.label,
    note: data.note.trim(),
    tags: data.tags.trim(),
    meta,
    metaText: Object.values(meta).filter(Boolean).join(" "),
    mediaIds: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

function recordToForm(record) {
  return {
    ...createEmptyForm(),
    type: record.type,
    dateTime: record.dateTime,
    title: record.title,
    note: record.note,
    tags: record.tags || "",
    ...(record.meta || {})
  };
}

function buildMedia(file) {
  return {
    id: crypto.randomUUID(),
    name: file.name,
    type: file.type || "application/octet-stream",
    size: file.size,
    blob: file,
    createdAt: new Date().toISOString()
  };
}
