"use client";

import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SHIFTS, WEEK_DAYS } from "./constants";
import { formatDate, getDateKey } from "./utils";

type ScheduleMobileListProps = {
  weekDates: Date[];
  copied: string | null;
  getShift: (date: Date) => string;
  onChangeShift: (date: Date, value: string) => void;
  onCopyDay: (date: Date, index: number) => void;
};

export function ScheduleMobileList({
  weekDates,
  copied,
  getShift,
  onChangeShift,
  onCopyDay,
}: ScheduleMobileListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:hidden">
      {weekDates.map((date, index) => {
        const currentShift = getShift(date);

        return (
          <Card
            key={getDateKey(date)}
            className="border-border/80 shadow-none"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 pb-3">
              <div className="space-y-1">
                <CardTitle className="text-base font-semibold">
                  {formatDate(date)}
                </CardTitle>
                <CardDescription>{WEEK_DAYS[index]}</CardDescription>
              </div>

              <Button
                type="button"
                onClick={() => onCopyDay(date, index)}
                className="
                  inline-flex
                  h-8 w-8
                  items-center
                  justify-center
                  rounded-md
                  border
                  border-input
                  bg-background
                  transition-colors
                  hover:bg-accent
                  hover:text-accent-foreground
                "
                title="複製"
              >
                {copied === `day-${index}` ? (
                  <Check size={16} className="text-black" />
                ) : (
                  <Copy size={16} className="text-black" />
                )}
              </Button>
            </CardHeader>

            <CardContent className="p-4 pt-0">
              <select
                value={currentShift}
                onChange={(event) => onChangeShift(date, event.target.value)}
                className="
                  h-10
                  w-full
                  rounded-md
                  border
                  border-input
                  bg-background
                  px-3 py-2
                  text-sm
                  outline-none
                  focus:ring-2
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
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
