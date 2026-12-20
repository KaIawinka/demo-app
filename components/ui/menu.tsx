"use client";

import { Menu as Base } from "@base-ui/react/menu";
import { cn } from "@/lib/cn";

type Item = { label: string; onSelect: () => void; icon?: React.ReactNode; danger?: boolean };

export function Menu({ trigger, items }: { trigger: React.ReactElement; items: Item[] }) {
  return (
    <Base.Root>
      <Base.Trigger render={trigger} />
      <Base.Portal>
        <Base.Positioner sideOffset={6} align="end" className="z-50">
          <Base.Popup className="min-w-44 rounded-control border border-line bg-bg p-1 shadow-lg transition duration-150 outline-none data-ending-style:opacity-0 data-starting-style:opacity-0">
            {items.map(({ label, onSelect, icon, danger }) => (
              <Base.Item
                key={label}
                onClick={onSelect}
                className={cn(
                  "flex h-10 cursor-pointer items-center gap-2.5 rounded-[max(0px,calc(var(--r-control)-3px))] px-3 outline-none data-highlighted:bg-surface [&_svg]:size-4",
                  danger && "text-danger",
                )}
              >
                {icon}
                {label}
              </Base.Item>
            ))}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
