"use client";

import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SHIFTS, WEEK_DAYS } from "./constants";
import { formatDate, getDateKey } from "./utils";

type ScheduleTableProps = {
  weekDates: Date[];
  copied: string | null;
  getShift: (date: Date) => string;
  onChangeShift: (date: Date, value: string) => void;
  onCopyDay: (date: Date, index: number) => void;
};

export function ScheduleTable({
  weekDates,
  copied,
  getShift,
  onChangeShift,
  onCopyDay,
}: ScheduleTableProps) {
  return (
    <div className="hidden overflow-hidden rounded-xl border md:block">
      <table className="w-full text-sm">
        <thead className="bg-muted/50 text-muted-foreground">
          <tr>
            <th className="px-4 py-3 text-left font-medium">日期</th>
            <th className="px-4 py-3 text-left font-medium">星期</th>
            <th className="px-4 py-3 text-left font-medium">班別</th>
            <th className="w-20 px-4 py-3 text-center font-medium">複製</th>
          </tr>
        </thead>

        <tbody>
          {weekDates.map((date, index) => {
            const currentShift = getShift(date);

            return (
              <tr
                key={getDateKey(date)}
                className="border-t transition-colors hover:bg-muted/50"
              >
                <td className="px-4 py-4 font-medium">{formatDate(date)}</td>
                <td className="px-4 py-4">{WEEK_DAYS[index]}</td>
                <td className="px-4 py-4">
                  <select
                    value={currentShift}
                    onChange={(event) =>
                      onChangeShift(date, event.target.value)
                    }
                    className="
                      h-9
                      w-full
                      max-w-50
                      rounded-md
                      border
                      border-input
                      bg-background
                      px-3
                      text-sm
                      shadow-sm
                      outline-none
                      focus:ring-1
                      focus:ring-ring
                    "
                  >
                    <option value="" disabled>
                      選擇班別
                    </option>

                    {SHIFTS.map((shift) => (
                      <option key={shift.value} value={shift.value}>
                        {shift.label}
                      </option>
                    ))}
                  </select>
                </td>

                <td className="px-4 py-4 text-center">
                  <Button
                    type="button"
                    onClick={() => onCopyDay(date, index)}
                    variant="ghost"
                    className="
                      inline-flex
                      h-8 w-8
                      items-center
                      justify-center
                      rounded-md
                      transition-colors
                      hover:bg-accent
                      hover:text-accent-foreground
                    "
                    title="複製"
                  >
                    {copied === `day-${index}` ? (
                      <Check size={16} className="text-black" />
                    ) : (
                      <Copy size={16} />
                    )}
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
