"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { m } from "framer-motion";
import { cn } from "@/lib/utils";
import { PORTFOLIO_EASE } from "@/components/layout/Reveal";

export const TabsRoot = BaseTabs.Root;
export const TabsPanel = BaseTabs.Panel;

export function TabsList({
  className,
  ...props
}: BaseTabs.List.Props) {
  return (
    <BaseTabs.List
      className={cn(
        "inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-surface p-1",
        className,
      )}
      {...props}
    />
  );
}

interface TabsTabProps extends BaseTabs.Tab.Props {
  active?: boolean;
  layoutId?: string;
}

export function TabsTab({
  className,
  active,
  layoutId,
  children,
  ...props
}: TabsTabProps) {
  return (
    <BaseTabs.Tab
      className={cn(
        "relative inline-flex min-h-9 cursor-pointer items-center justify-center rounded-[8px] px-3.5 text-sm font-medium whitespace-nowrap text-fg-secondary transition-colors hover:text-fg-primary data-[active]:text-fg-primary",
        className,
      )}
      {...props}
    >
      {layoutId && active && (
        <m.span
          layoutId={layoutId}
          transition={{ duration: 0.24, ease: PORTFOLIO_EASE }}
          className="absolute inset-0 rounded-[8px] border border-border-strong bg-surface-raised"
        />
      )}
      <span className="relative z-10">{children}</span>
    </BaseTabs.Tab>
  );
}
