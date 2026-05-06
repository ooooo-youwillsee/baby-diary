export const menuItems = [
  { key: "overview", label: "宝宝记", desc: "成长动态" },
  { key: "records", label: "记录", desc: "快速记录" },
  { key: "timeline", label: "相册", desc: "时间轴" },
  { key: "stats", label: "统计", desc: "成长数据" },
  { key: "profile", label: "我的", desc: "档案与备份" }
];

export const recordTypes = [
  { value: "diary", label: "日记", fields: ["mood", "tags"] },
  { value: "feeding", label: "喂养", fields: ["amount", "unit"] },
  { value: "sleep", label: "睡眠", fields: ["startTime", "endTime"] },
  { value: "diaper", label: "尿布", fields: ["diaperKind", "state"] },
  { value: "health", label: "健康", fields: ["temperature", "medicine"] },
  { value: "growth", label: "成长", fields: ["height", "weight", "head"] },
  { value: "vaccine", label: "疫苗", fields: ["vaccineName", "nextDate"] },
  { value: "milestone", label: "里程碑", fields: ["milestoneName", "tags"] }
];

export const fieldLabels = {
  mood: "心情",
  amount: "数量",
  unit: "单位",
  startTime: "开始",
  endTime: "结束",
  diaperKind: "类型",
  state: "状态",
  temperature: "体温",
  medicine: "用药",
  height: "身高",
  weight: "体重",
  head: "头围",
  vaccineName: "疫苗",
  nextDate: "下次提醒",
  milestoneName: "里程碑"
};

export const initialProfile = {
  name: "小宝贝",
  nickname: "",
  birthday: "",
  gender: "",
  notes: ""
};

export const baseCsvFields = ["id", "type", "typeLabel", "dateTime", "title", "note", "tags", "mediaCount"];

export const typeLabelMap = Object.fromEntries(recordTypes.map((item) => [item.value, item.label]));
