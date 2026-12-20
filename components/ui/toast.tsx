"use client";

import { Toast as Base } from "@base-ui/react/toast";
import { X } from "lucide-react";
import { useT } from "@/components/ui/text";

const manager = Base.createToastManager();

/** toast("Saved") or toast("Deleted", { label: "Undo", onClick }). Needs <Toaster /> in the layout. */
export function toast(title: string, action?: { label: string; onClick: () => void }) {
  const id = manager.add({
    title,
    actionProps: action && {
      children: action.label,
      onClick: () => {
        action.onClick();
        manager.close(id);
      },
    },
  });
}

export function Toaster() {
  return (
    <Base.Provider toastManager={manager}>
      <Base.Portal>
        <Base.Viewport className="fixed right-4 bottom-4 left-4 z-60 grid gap-2 sm:left-auto sm:w-88">
          <List />
        </Base.Viewport>
      </Base.Portal>
    </Base.Provider>
  );
}

function List() {
  const t = useT();
  const { toasts } = Base.useToastManager();
  return toasts.map((item) => (
    <Base.Root
      key={item.id}
      toast={item}
      className="invert-palette flex items-center gap-2 rounded-control py-1.5 pr-1.5 pl-4 shadow-lg transition duration-200 data-ending-style:opacity-0 data-starting-style:translate-y-2 data-starting-style:opacity-0"
    >
      <Base.Title className="min-w-0 flex-1 py-2" />
      <Base.Action className="h-10 rounded-control px-3 font-medium text-accent hover:bg-surface" />
      <Base.Close aria-label={t.close} className="grid size-10 place-items-center rounded-control hover:bg-surface">
        <X className="size-4" />
      </Base.Close>
    </Base.Root>
  ));
}
