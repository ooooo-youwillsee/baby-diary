import JSZip from "jszip";
import Papa from "papaparse";
import { baseCsvFields, initialProfile, typeLabelMap } from "../constants/app";
import { clearStore, getAll, putItem, stores } from "./database";
import { todayStamp } from "../utils/date";
import { downloadBlob, safeFileName } from "../utils/download";

const BACKUP_VERSION = 1;

export async function exportZipBackup({ profile, records, mediaFiles }) {
  const zip = new JSZip();
  const backup = {
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    profile,
    records,
    media: mediaFiles.map(({ blob, ...media }) => media)
  };

  zip.file("backup.json", JSON.stringify(backup, null, 2));
  mediaFiles.forEach((media) => {
    zip.file(`media/${media.id}-${safeFileName(media.name)}`, media.blob);
  });

  const blob = await zip.generateAsync({ type: "blob" });
  downloadBlob(blob, `baby-diary-backup-${todayStamp()}.zip`);
}

export function exportRecordsCsv(records) {
  const rows = records.map((record) => ({
    id: record.id,
    type: record.type,
    typeLabel: typeLabelMap[record.type],
    dateTime: record.dateTime,
    title: record.title,
    note: record.note,
    tags: record.tags,
    mediaCount: record.mediaIds?.length || 0,
    ...record.meta
  }));
  const csv = Papa.unparse(rows);
  downloadBlob(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }), `baby-diary-records-${todayStamp()}.csv`);
}

export async function importBackupFile(file, mode, fallbackDateTime) {
  if (file.name.toLowerCase().endsWith(".zip")) {
    return importZip(file, mode);
  }
  if (file.name.toLowerCase().endsWith(".csv")) {
    return importCsv(file, mode, fallbackDateTime);
  }
  throw new Error("请选择 ZIP 或 CSV 文件");
}

async function importZip(file, mode) {
  const zip = await JSZip.loadAsync(file);
  const backupFile = zip.file("backup.json");
  if (!backupFile) {
    throw new Error("ZIP 中缺少 backup.json");
  }

  const backup = JSON.parse(await backupFile.async("string"));
  if (mode === "replace") {
    await clearStore(stores.records);
    await clearStore(stores.media);
  }

  const existingIds = new Set((await getAll(stores.records)).map((record) => record.id));
  await putItem(stores.meta, { key: "profile", value: backup.profile || initialProfile });

  let importedRecords = 0;
  for (const record of backup.records || []) {
    if (mode === "merge" && existingIds.has(record.id)) continue;
    await putItem(stores.records, record);
    importedRecords += 1;
  }

  let importedMedia = 0;
  for (const media of backup.media || []) {
    const entryName = Object.keys(zip.files).find((name) => name.startsWith(`media/${media.id}-`));
    if (!entryName) continue;
    const blob = await zip.file(entryName).async("blob");
    await putItem(stores.media, { ...media, blob });
    importedMedia += 1;
  }

  return `ZIP 导入完成：${importedRecords} 条记录，${importedMedia} 个附件`;
}

async function importCsv(file, mode, fallbackDateTime) {
  const text = await file.text();
  const parsed = Papa.parse(text, { header: true, skipEmptyLines: true });
  if (parsed.errors.length) {
    throw new Error(parsed.errors[0].message);
  }
  if (mode === "replace") {
    await clearStore(stores.records);
    await clearStore(stores.media);
  }

  const existingIds = new Set((await getAll(stores.records)).map((record) => record.id));
  let count = 0;
  for (const row of parsed.data) {
    const type = row.type || "diary";
    const record = {
      id: row.id || crypto.randomUUID(),
      type,
      dateTime: row.dateTime || fallbackDateTime(),
      title: row.title || typeLabelMap[type] || "导入记录",
      note: row.note || "",
      tags: row.tags || "",
      meta: extractMeta(row),
      metaText: "",
      mediaIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    record.metaText = Object.values(record.meta).filter(Boolean).join(" ");
    if (mode === "merge" && existingIds.has(record.id)) continue;
    await putItem(stores.records, record);
    count += 1;
  }

  return `CSV 导入完成：${count} 条记录`;
}

function extractMeta(row) {
  return Object.fromEntries(Object.entries(row).filter(([key, value]) => !baseCsvFields.includes(key) && value));
}
