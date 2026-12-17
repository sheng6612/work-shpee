"use client";

import { useState } from "react";
import { CalendarDays, Send } from "lucide-react";
import Reward from "@/components/reward";
import Scheduling from "@/components/scheduling";

type TabId = "scheduling" | "reward";

const TABS: { id: TabId; label: string; icon: typeof Send }[] = [
  { id: "scheduling", label: "回報 (Scheduling)", icon: Send },
  { id: "reward", label: "排班 (Reward)", icon: CalendarDays },
];

export default function HomeTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("scheduling");

  return (
    <div className="min-h-screen w-full bg-background p-4 md:p-8 space-y-6">
      {/* 選單區域 (仿 shadcn Tabs 風格) */}
      <div className="mx-auto flex max-w-md items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`
              inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-all
              ${activeTab === id ? "bg-background text-foreground shadow-sm" : "hover:text-foreground"}
            `}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>

      {/* 內容渲染區域 */}
      <div className="mx-auto w-full max-w-4xl pt-4">
        {activeTab === "scheduling" && <Scheduling />}
        {activeTab === "reward" && <Reward />}
      </div>
    </div>
  );
}
