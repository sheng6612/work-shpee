"use client";

import { Check, Clock, Copy, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { SectionData, SectionKey } from "./types";

type ReportSectionProps = {
  title: string;
  section: SectionKey;
  boxLabel: string;
  timeLabel: string;
  unableLabel: string;
  copyKey: string;
  data: SectionData;
  copied: string | null;
  onUpdate: (
    section: SectionKey,
    field: keyof SectionData,
    value: string
  ) => void;
  onCurrentTime: (section: SectionKey) => void;
  onCopy: (text: string, key: string) => void;
  getText: () => string;
};

export function ReportSection({
  title,
  section,
  boxLabel,
  timeLabel,
  unableLabel,
  copyKey,
  data,
  copied,
  onUpdate,
  onCurrentTime,
  onCopy,
  getText,
}: ReportSectionProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Package size={19} />
              {title}
            </CardTitle>
            <CardDescription className="mt-1">填寫完成狀況</CardDescription>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onCopy(getText(), copyKey)}
          >
            {copied === copyKey ? (
              <>
                <Check size={16} />
                已複製
              </>
            ) : (
              <>
                <Copy size={16} />
                複製
              </>
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* 數量 */}
          <div className="space-y-2">
            <label className="text-sm font-medium">{boxLabel}</label>
            <div className="flex items-center justify-between gap-2">
              <Input
                type="number"
                min="0"
                inputMode="numeric"
                placeholder={`請輸入${boxLabel}`}
                value={data.boxes}
                onChange={(event) =>
                  onUpdate(section, "boxes", event.target.value)
                }
              />
              <Input
                type="number"
                min="0"
                inputMode="numeric"
                placeholder="拆箱/散件"
                value={data.Unboxed}
                onChange={(event) =>
                  onUpdate(section, "Unboxed", event.target.value || "")
                }
              />
            </div>
          </div>

          {/* 完成時間 */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium">
              <Clock size={16} />
              {timeLabel}
            </label>

            <div className="flex gap-2">
              <Input
                type="time"
                value={data.completedAt}
                onChange={(event) =>
                  onUpdate(section, "completedAt", event.target.value)
                }
              />

              <Button
                type="button"
                variant="outline"
                className="shrink-0"
                onClick={() => onCurrentTime(section)}
              >
                現在
              </Button>
            </div>
          </div>

          {/* 無法數量 */}
          <div className="space-y-2">
            <label className="text-sm font-medium">{unableLabel}</label>
            <Input
              type="number"
              min="0"
              inputMode="numeric"
              placeholder="沒有請填 0"
              value={data.unableCount}
              onChange={(event) =>
                onUpdate(section, "unableCount", event.target.value)
              }
            />
          </div>

          {/* 說明 */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-medium">無法處理說明</label>
            <Textarea
              placeholder="如果沒有請留空"
              value={data.reason}
              onChange={(event) =>
                onUpdate(section, "reason", event.target.value)
              }
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
