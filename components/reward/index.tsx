"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Check, Copy } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCopyText } from "@/hooks/use-copy-text";
import { ScheduleMobileList } from "./schedule-mobile-list";
import { ScheduleTable } from "./schedule-table";
import type { Schedule } from "./types";
import { formatDate, getDateKey, getMonday, getWeekDates } from "./utils";
import { WeekNavigator } from "./week-navigator";

export default function Reward() {
  const [weekStart, setWeekStart] = useState<Date>(() => getMonday(new Date()));
  const [schedule, setSchedule] = useState<Schedule>({});
  const { copied, copyText } = useCopyText();

  const weekDates = useMemo(() => getWeekDates(weekStart), [weekStart]);

  const changeShift = (date: Date, value: string) => {
    const key = getDateKey(date);
    setSchedule((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const getShift = (date: Date) => schedule[getDateKey(date)] ?? "";

  const copyDay = (date: Date, index: number) => {
    const shift = getShift(date) || "未排班";
    void copyText(`${formatDate(date)} : ${shift}`, `day-${index}`);
  };

  const copyAll = () => {
    const text = weekDates
      .map((date) => {
        const shift = getShift(date) || "未排班";
        return `${formatDate(date)} : ${shift}`;
      })
      .join("\n");

    void copyText(text, "all");
  };

  const changeWeek = (amount: number) => {
    setWeekStart((prev) => {
      const newDate = new Date(prev);
      newDate.setDate(newDate.getDate() + amount * 7);
      return newDate;
    });
  };

  const weekTitle = `${formatDate(weekDates[0])} ～ ${formatDate(weekDates[6])}`;

  return (
    <Card className="w-full shadow-sm">
      <CardHeader className="flex flex-col gap-4 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full flex-col gap-1.5 sm:w-auto">
          <div className="flex items-center justify-between sm:justify-start sm:gap-4">
            <CardTitle className="flex items-center gap-2 text-xl font-semibold">
              <CalendarDays size={22} className="text-primary" />
              週排班
            </CardTitle>
          </div>
          <CardDescription className="text-sm">{weekTitle}</CardDescription>
        </div>

        <button
          type="button"
          onClick={copyAll}
          className="
            relative z-10
            inline-flex h-10 w-fit shrink-0 items-center justify-center gap-2
            rounded-md border border-input bg-background
            px-4 py-2 text-sm font-medium shadow-sm
            transition-all active:scale-95 active:bg-accent/80
            hover:bg-accent hover:text-accent-foreground
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring
          "
        >
          {copied === "all" ? (
            <>
              <Check size={16} className="text-green-500" />
              已複製
            </>
          ) : (
            <>
              <Copy size={16} />
              複製全部
            </>
          )}
        </button>
      </CardHeader>

      <CardContent className="space-y-6">
        <WeekNavigator weekTitle={weekTitle} onChangeWeek={changeWeek} />

        <ScheduleTable
          weekDates={weekDates}
          copied={copied}
          getShift={getShift}
          onChangeShift={changeShift}
          onCopyDay={copyDay}
        />

        <ScheduleMobileList
          weekDates={weekDates}
          copied={copied}
          getShift={getShift}
          onChangeShift={changeShift}
          onCopyDay={copyDay}
        />
      </CardContent>
    </Card>
  );
}
