import type { AppData } from "./types";

// Daily expense amounts visible in the statistics calendar
const calendarAmounts: Record<string, number> = {
  "2026-06-01": 134.02,
  "2026-06-02": 509.97,
  "2026-06-03": 296.54,
  "2026-06-04": 388.85,
  "2026-06-05": 64.83,
  "2026-06-06": 186.31,
  "2026-06-08": 85.57,
  "2026-06-09": 106.46,
  "2026-06-10": 14.10,
  "2026-06-11": 157.11,
  "2026-06-12": 22.73,
  "2026-06-13": 310.00,
};

const categories: Array<{ category: string; sub: string; emoji: string; bg: string; member?: string }> = [
  { category: "娱乐", sub: "美容按摩", emoji: "🎵", bg: "#FFE4EC", member: "妈妈" },
  { category: "家庭", sub: "会员订阅", emoji: "⭐", bg: "#E8F4FD", member: "家庭" },
  { category: "吃喝", sub: "三餐", emoji: "🍱", bg: "#FFF3E0", member: "爸爸" },
  { category: "出行", sub: "打车", emoji: "🚕", bg: "#F3E5F5", member: "妈妈" },
  { category: "住房", sub: "物业费", emoji: "🏢", bg: "#E8F5E9", member: "家庭" },
  { category: "儿童", sub: "培训", emoji: "📚", bg: "#FFF9C4", member: "儿子" },
  { category: "日用", sub: "京东", emoji: "🛒", bg: "#FCE4EC", member: "爸爸" },
];

let txId = 1;
function makeTx(date: string, amount: number, catIdx: number, time: string, note: string) {
  const c = categories[catIdx % categories.length];
  return {
    id: `tx${txId++}`,
    ledgerId: "1",
    type: "expense" as const,
    category: c.category,
    subcategory: c.sub,
    iconEmoji: c.emoji,
    iconBg: c.bg,
    amount,
    date,
    time,
    note,
  };
}

const transactions = Object.entries(calendarAmounts).flatMap(([date, total], i) => {
  // Split into 1-3 transactions per day to make it realistic
  if (total < 100) return [makeTx(date, total, i, "10:30", "日常消费")];
  const half = Math.round(total * 0.6 * 100) / 100;
  return [
    makeTx(date, half, i, "09:15", ""),
    makeTx(date, Math.round((total - half) * 100) / 100, (i + 2) % categories.length, "18:42", ""),
  ];
});

// Add the two specific transactions from the bill screen
transactions.push({
  id: "tx_bill1",
  ledgerId: "1",
  type: "expense",
  category: "家庭",
  subcategory: "会员订阅",
  iconEmoji: "📍",
  iconBg: "#F2F2F7",
  amount: 10,
  date: "2026-06-13",
  time: "15:18",
  note: "deepseak",
});
transactions.push({
  id: "tx_bill2",
  ledgerId: "1",
  type: "expense",
  category: "娱乐",
  subcategory: "美容按摩",
  iconEmoji: "🎵",
  iconBg: "#FFE4EC",
  amount: 300,
  date: "2026-06-13",
  time: "11:46",
  note: "妙想多定金",
});

export const DEFAULT_APP_DATA: AppData = {
  ledgers: [{ id: "1", name: "家庭账本", color: "#FFD60A" }],
  activeLedgerId: "1",
  transactions,
};

const STORAGE_KEY = "app_data_v1";

export function loadAppData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppData;
  } catch {}
  return DEFAULT_APP_DATA;
}

export function saveAppData(data: AppData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}
