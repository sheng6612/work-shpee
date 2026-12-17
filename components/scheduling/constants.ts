import type { ReportSectionConfig, SectionKey } from "./types";

export const STORAGE_PREFIX = "scheduling-report-";

export const STORES = [
  { value: "民主橫", label: "民主橫" },
  { value: "新盛", label: "新盛" },
  { value: "五福", label: "五福" },
  { value: "六合", label: "六合" },
  { value: "新興七賢", label: "新興七賢" },
  { value: "忠孝", label: "忠孝" },
  { value: "復興", label: "復興" },
  { value: "大智", label: "大智" },
  { value: "ˊ成功", label: "成功" },
  { value: "八德二", label: "八德二" },
  { value: "長城", label: "長城" },
  { value: "新江", label: "新江" },
  { value: "大同", label: "大同" },
] as const;

export const REPORT_SECTIONS: ReportSectionConfig[] = [
  {
    title: "SCS上架完成回報",
    section: "scsUpload",
    boxLabel: "到貨箱數",
    timeLabel: "上架完成時間",
    unableLabel: "無法上架顆數",
    copyKey: "scs",
  },
  {
    title: "NDD上架完成回報",
    section: "nddUpload",
    boxLabel: "到貨箱數",
    timeLabel: "上架完成時間",
    unableLabel: "無法上架顆數",
    copyKey: "ndd-upload",
  },
  {
    title: "NDD打包完成回報",
    section: "nddPacking",
    boxLabel: "打包箱數",
    timeLabel: "打包完成時間",
    unableLabel: "無法打包顆數",
    copyKey: "ndd-packing",
  },
  {
    title: "FBS打包完成回報",
    section: "fbsPacking",
    boxLabel: "打包包數",
    timeLabel: "打包完成時間",
    unableLabel: "無法打包顆數",
    copyKey: "fbs-packing",
  },
  {
    title: "SCS HD打包完成回報",
    section: "scsHdPacking",
    boxLabel: "打包包數",
    timeLabel: "打包完成時間",
    unableLabel: "無法打包顆數",
    copyKey: "scs-hd",
  },
];

export const COPY_ALL_ORDER: SectionKey[] = [
  "scsUpload",
  "nddUpload",
  "nddPacking",
  "scsHdPacking",
  "fbsPacking",
];
