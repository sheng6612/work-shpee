"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

type WeekNavigatorProps = {
  weekTitle: string;
  onChangeWeek: (amount: number) => void;
};

export function WeekNavigator({
  weekTitle,
  onChangeWeek,
}: WeekNavigatorProps) {
  return (
    <div
      className="
        flex items-center justify-between
        rounded-xl
        border
        bg-card
        p-2
        text-card-foreground
        shadow-sm
      "
    >
      <Button
        type="button"
        onClick={() => onChangeWeek(-1)}
        className="
          inline-flex h-9 w-9
          items-center justify-center
          rounded-md
          transition-colors
          hover:bg-accent
          hover:text-accent-foreground
        "
        title="上一週"
        variant="ghost"
      >
        <ChevronLeft size={20} />
      </Button>

      <div className="text-center">
        <div className="mb-1.5 text-sm font-medium">本週</div>
        <div className="text-xs text-muted-foreground">{weekTitle}</div>
      </div>

      <Button
        type="button"
        onClick={() => onChangeWeek(1)}
        className="
          inline-flex h-9 w-9
          items-center justify-center
          rounded-md
          transition-colors
          hover:bg-accent
          hover:text-accent-foreground
        "
        title="下一週"
        variant="ghost"
      >
        <ChevronRight size={20} />
      </Button>
    </div>
  );
}
