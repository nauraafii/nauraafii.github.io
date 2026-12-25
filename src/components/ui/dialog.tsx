"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const DialogRoot = BaseDialog.Root;
export const DialogTrigger = BaseDialog.Trigger;
export const DialogClose = BaseDialog.Close;

export function DialogContent({
  className,
  children,
  closeLabel = "Close dialog",
  ...props
}: BaseDialog.Popup.Props & { closeLabel?: string }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/70 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
      <BaseDialog.Popup
        className={cn(
          "fixed top-1/2 left-1/2 z-50 max-h-[88vh] w-[min(calc(100%-2rem),46rem)] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[16px] border border-border-strong bg-surface text-fg-primary shadow-2xl transition-[transform,opacity] duration-200 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0",
          className,
        )}
        {...props}
      >
        {children}
        <BaseDialog.Close
          aria-label={closeLabel}
          className="absolute top-4 right-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[8px] border border-border bg-bg text-fg-secondary transition-[color,border-color,background-color,transform] duration-150 hover:border-border-strong hover:bg-surface-raised hover:text-fg-primary active:scale-[0.98]"
        >
          <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </BaseDialog.Close>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}

export function DialogTitle({ className, ...props }: BaseDialog.Title.Props) {
  return (
    <BaseDialog.Title
      className={cn(
        "font-serif text-2xl font-normal leading-[1.12] tracking-[-0.025em] text-fg-primary sm:text-3xl",
        className,
      )}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: BaseDialog.Description.Props) {
  return (
    <BaseDialog.Description
      className={cn("text-sm leading-relaxed text-fg-secondary", className)}
      {...props}
    />
  );
}
