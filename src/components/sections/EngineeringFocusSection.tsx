"use client";

import { usePreferences } from "@/components/providers/AppProviders";
import { Reveal } from "@/components/layout/Reveal";
import { Badge } from "@/components/ui/badge";
import { backgroundEntries, focusAreas } from "@/data/profile";

export function EngineeringFocusSection() {
  const { locale, copy } = usePreferences();

  return (
    <section
      id="focus"
      aria-labelledby="focus-heading"
      className="scroll-mt-20 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2
              id="focus-heading"
              className="text-2xl font-medium tracking-[-0.02em] text-fg-primary sm:text-3xl"
            >
              {copy.focus.heading}
            </h2>
            <p className="mt-3 text-fg-secondary">{copy.focus.subheading}</p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {focusAreas.map((area, index) => (
            <Reveal key={area.id} delay={index * 0.05}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
                <span className="font-mono text-xs text-fg-muted tabular-nums">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-medium text-fg-primary">
                  {area.title[locale]}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-secondary">
                  {area.description[locale]}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {area.tools.map((tool) => (
                    <Badge key={tool}>{tool}</Badge>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-2xl border border-border bg-surface p-6">
            <h3 className="text-sm font-medium text-fg-primary">
              {copy.focus.backgroundHeading}
            </h3>
            <div className="mt-4 divide-y divide-border">
              {backgroundEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-6"
                >
                  <span className="font-mono text-xs text-fg-muted tabular-nums">
                    {entry.period[locale]}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-fg-primary">
                      {entry.role[locale]} ·{" "}
                      <span className="font-normal text-fg-secondary">
                        {entry.organization}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-fg-secondary">
                      {entry.detail[locale]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
