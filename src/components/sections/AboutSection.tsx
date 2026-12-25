"use client";

import { usePreferences } from "@/components/providers/AppProviders";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { focusAreas, timelineEntries } from "@/data/profile";

export function AboutSection() {
  const { locale, copy } = usePreferences();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Structured hairline technical focus rows */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2
                id="about-heading"
                className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.025em] text-balance text-fg-primary sm:text-4xl"
              >
                {copy.about.heading}
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-[1.6] text-pretty text-fg-secondary sm:text-base">
                {copy.about.subheading}
              </p>
            </Reveal>

            <div className="mt-8 border-b border-border">
              {focusAreas.map((area, idx) => (
                <Reveal key={area.id} delay={idx * 0.05}>
                  <article className="grid gap-3 border-t border-border py-6 sm:grid-cols-[44px_minmax(0,1fr)] sm:gap-4">
                    <span className="font-mono text-xs text-accent-ink tabular-nums sm:pt-1">
                      {area.index}
                    </span>
                    <div>
                      <h3 className="text-base font-medium text-fg-primary">
                        {area.title[locale]}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                        {area.description[locale]}
                      </p>
                      <p className="mt-3 font-mono text-xs text-fg-muted">
                        {area.tools.join(" · ")}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: Tight chronological timeline */}
          <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10">
            <Reveal delay={0.08}>
              <h3 className="font-serif text-2xl font-normal leading-[1.15] tracking-[-0.02em] text-fg-primary">
                {copy.about.timelineHeading}
              </h3>

              <ol className="mt-6 border-b border-border">
                {timelineEntries.map((entry) => (
                  <li
                    key={entry.id}
                    className="grid gap-1.5 border-t border-border py-5 sm:grid-cols-[136px_minmax(0,1fr)] sm:items-baseline sm:gap-4"
                  >
                    <span className="font-mono text-xs text-fg-muted tabular-nums">
                      {entry.period[locale]}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-fg-primary">
                        {entry.role[locale]}
                      </p>
                      <p className="mt-0.5 text-sm text-fg-secondary">
                        {entry.organization}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
