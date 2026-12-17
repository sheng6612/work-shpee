"use client";

import { CalendarDays, Check, Copy, Send, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STORES } from "./constants";

type ReportHeaderProps = {
  date: string;
  store: string;
  copiedAll: boolean;
  onStoreChange: (store: string) => void;
  onCopyAll: () => void;
};

export function ReportHeader({
  date,
  store,
  copiedAll,
  onStoreChange,
  onCopyAll,
}: ReportHeaderProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Send size={20} />
              工作回報
            </CardTitle>
            <CardDescription className="mt-1">
              填寫今日門市工作完成狀況
            </CardDescription>
          </div>

          <Button
            type="button"
            onClick={onCopyAll}
            className="w-full sm:w-auto"
          >
            {copiedAll ? (
              <>
                <Check size={17} />
                已複製全部
              </>
            ) : (
              <>
                <Copy size={17} />
                複製全部
              </>
            )}
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* 日期 */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium">
              <CalendarDays size={16} />
              日期
            </label>
            <Input type="date" value={date} readOnly />
          </div>

          {/* 門市 */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium">
              <Store size={16} />
              門市
            </label>

            <Select
              value={store}
              onValueChange={(value) => {
                if (!value) return;
                onStoreChange(value);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="選擇門市" />
              </SelectTrigger>

              <SelectContent>
                {STORES.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
