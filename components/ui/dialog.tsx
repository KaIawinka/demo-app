"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useT } from "@/components/ui/text";

type Props = {
  title: string;
  description?: string;
  /** The element that opens it, e.g. <Button>Add</Button>. Leave out when `open` is controlled. */
  trigger?: React.ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** "side" slides in from the right edge: menus, filters, details. */
  place?: "center" | "side";
  children: React.ReactNode;
};

export function Dialog({ title, description, trigger, open, onOpenChange, place = "center", children }: Props) {
  const t = useT();
  return (
    <Base.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Base.Trigger render={trigger} />}
      <Base.Portal>
        <Base.Backdrop className="fixed inset-0 z-40 bg-[rgb(0_0_0/0.5)] transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Base.Popup
          className={cn(
            "fixed z-50 grid content-start gap-5 overflow-y-auto overscroll-contain border-line bg-bg p-6 transition duration-200 ease-out",
            place === "center" &&
              "top-1/2 left-1/2 max-h-[90dvh] w-[min(30rem,calc(100vw-2rem))] -translate-1/2 rounded-panel border data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97 data-starting-style:opacity-0",
            place === "side" &&
              "inset-y-0 right-0 w-[min(22rem,88vw)] border-l data-ending-style:translate-x-full data-starting-style:translate-x-full",
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="grid gap-1 pt-2">
              <Base.Title className="text-xl leading-tight font-semibold">{title}</Base.Title>
              {description && <Base.Description className="text-muted">{description}</Base.Description>}
            </div>
            <Base.Close aria-label={t.close} className={buttonClass({ variant: "quiet", size: "icon" }, "-mr-2")}>
              <X className="size-5" />
            </Base.Close>
          </div>
          {children}
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
}

/** Closes the dialog on click: <DialogClose render={<Button>Cancel</Button>} /> */
export const DialogClose = Base.Close;
