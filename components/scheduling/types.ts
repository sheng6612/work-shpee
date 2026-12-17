export type SectionData = {
  boxes: string;
  Unboxed?: string;
  completedAt: string;
  unableCount: string;
  reason: string;
};

export type ReportData = {
  date: string;
  store: string;
  scsUpload: SectionData;
  nddUpload: SectionData;
  nddPacking: SectionData;
  scsHdPacking: SectionData;
  fbsPacking: SectionData;
};

export type SectionKey =
  | "scsUpload"
  | "nddUpload"
  | "nddPacking"
  | "scsHdPacking"
  | "fbsPacking";

export type ReportSectionConfig = {
  title: string;
  section: SectionKey;
  boxLabel: string;
  timeLabel: string;
  unableLabel: string;
  copyKey: string;
};
