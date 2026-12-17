import { COPY_ALL_ORDER, STORAGE_PREFIX } from "./constants";
import type { ReportData, SectionData, SectionKey } from "./types";

export function getToday() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(date.getDate()).padStart(2, "0")}`;
}

export function getStorageKey(date: string) {
  return `${STORAGE_PREFIX}${date}`;
}

export function formatDate(date: string) {
  const [, month, day] = date.split("-");
  return `${Number(month)}/${Number(day)}`;
}

export function getCurrentTime() {
  const date = new Date();
  return `${String(date.getHours()).padStart(2, "0")}:${String(
    date.getMinutes()
  ).padStart(2, "0")}`;
}

export function createEmptySection(): SectionData {
  return {
    boxes: "",
    Unboxed: "",
    completedAt: "",
    unableCount: "",
    reason: "",
  };
}

export function createEmptyReport(date: string): ReportData {
  return {
    date,
    store: "",
    scsUpload: createEmptySection(),
    nddUpload: createEmptySection(),
    nddPacking: createEmptySection(),
    scsHdPacking: createEmptySection(),
    fbsPacking: createEmptySection(),
  };
}

export function loadInitialReport(): ReportData {
  const today = getToday();

  // SSR 時沒有 localStorage
  if (typeof window === "undefined") {
    return createEmptyReport(today);
  }

  const saved = localStorage.getItem(getStorageKey(today));
  if (saved) {
    try {
      const parsed = JSON.parse(saved) as ReportData;
      return {
        ...parsed,
        date: today,
      };
    } catch (error) {
      console.error("讀取排班資料失敗:", error);
    }
  }

  return createEmptyReport(today);
}

export function formatCount(boxes?: string, unboxed?: string) {
  const boxCount = boxes || "0";
  // 若 Unboxed 有填寫且不是 "0"、不是空字串，才串接 "+ 數量"
  if (unboxed && unboxed.trim() !== "" && unboxed !== "0") {
    return `${boxCount} + ${unboxed}`;
  }
  return boxCount;
}

export function formatSectionReport(
  report: ReportData,
  section: SectionKey
): string {
  const data = report[section];
  const dateLabel = formatDate(report.date);
  const count = formatCount(data.boxes, data.Unboxed);
  const completedAt = data.completedAt || "--:--";
  const reasonSuffix = data.reason ? `（${data.reason}）` : "";

  switch (section) {
    case "scsUpload":
      return `${dateLabel}
${report.store}
SCS上架完成回報
🔸到貨箱數：${count}
🔸上架完成時間:${completedAt}
🔸無法上架顆數：${data.unableCount || 0}${reasonSuffix}`;

    case "nddUpload":
      return `${dateLabel}
${report.store}
NDD上架完成回報
🔸到貨箱數：${count}
🔸上架完成時間:${completedAt}
🔸無法上架顆數：${data.unableCount || 0}${reasonSuffix}`;

    case "nddPacking":
      return `${dateLabel}
${report.store}
NDD打包完成回報
🔸打包箱數：${count}
🔸打包完成時間:${completedAt}
🔸無法打包顆數：${data.unableCount && data.unableCount !== "0" ? data.unableCount : ""}${reasonSuffix}`;

    case "scsHdPacking":
      return `${dateLabel}
${report.store}
SCS HD打包完成回報：
🔸打包包數：${count}
🔸打包完成時間:${completedAt}
🔸無法打包顆數：${data.unableCount || 0}${reasonSuffix}`;

    case "fbsPacking":
      return `${dateLabel}
${report.store}
FBS打包完成回報：
🔸打包包數：${count}
🔸打包完成時間:${completedAt}
🔸無法打包顆數：${data.unableCount || 0}${reasonSuffix}`;
  }
}

export function formatFullReport(report: ReportData): string {
  return COPY_ALL_ORDER.map((section) =>
    formatSectionReport(report, section)
  ).join("\n\n");
}
