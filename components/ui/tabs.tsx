"use client";

import { Tabs as Base } from "@base-ui/react/tabs";

type Tab = { label: string; content: React.ReactNode };

export function Tabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  return (
    <Base.Root defaultValue={tabs[0].label} className="grid gap-6">
      <Base.List aria-label={label} className="flex gap-6 overflow-x-auto border-b border-line">
        {tabs.map((tab) => (
          <Base.Tab
            key={tab.label}
            value={tab.label}
            className="h-11 border-b-2 border-transparent whitespace-nowrap text-muted -outline-offset-2 hover:text-ink data-active:border-accent data-active:text-ink"
          >
            {tab.label}
          </Base.Tab>
        ))}
      </Base.List>
      {tabs.map((tab) => (
        <Base.Panel key={tab.label} value={tab.label}>
          {tab.content}
        </Base.Panel>
      ))}
    </Base.Root>
  );
}
