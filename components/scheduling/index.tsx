"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopyText } from "@/hooks/use-copy-text";
import { REPORT_SECTIONS } from "./constants";
import { ReportHeader } from "./report-header";
import { ReportSection } from "./report-section";
import type { ReportData, SectionData, SectionKey } from "./types";
import {
  formatFullReport,
  formatSectionReport,
  getCurrentTime,
  getStorageKey,
  loadInitialReport,
} from "./utils";

export default function Scheduling() {
  const [report, setReport] = useState<ReportData>(loadInitialReport);
  const { copied, copyText } = useCopyText();

  // 自動保存
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    localStorage.setItem(getStorageKey(report.date), JSON.stringify(report));
  }, [report]);

  const updateSection = (
    section: SectionKey,
    field: keyof SectionData,
    value: string
  ) => {
    setReport((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const setCurrentTime = (section: SectionKey) => {
    updateSection(section, "completedAt", getCurrentTime());
  };

  const copyAll = () => {
    void copyText(formatFullReport(report), "all");
  };

  return (
    <div className="w-full space-y-6">
      <ReportHeader
        date={report.date}
        store={report.store}
        copiedAll={copied === "all"}
        onStoreChange={(store) => setReport((prev) => ({ ...prev, store }))}
        onCopyAll={copyAll}
      />

      {REPORT_SECTIONS.map((config) => (
        <ReportSection
          key={config.section}
          title={config.title}
          section={config.section}
          boxLabel={config.boxLabel}
          timeLabel={config.timeLabel}
          unableLabel={config.unableLabel}
          copyKey={config.copyKey}
          data={report[config.section]}
          copied={copied}
          onUpdate={updateSection}
          onCurrentTime={setCurrentTime}
          onCopy={copyText}
          getText={() => formatSectionReport(report, config.section)}
        />
      ))}

      <div className="pb-8">
        <Button
          type="button"
          variant="outline"
          onClick={copyAll}
          className="w-full"
        >
          {copied === "all" ? (
            <>
              <Check size={17} />
              已複製完整回報
            </>
          ) : (
            <>
              <Copy size={17} />
              複製完整回報
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
