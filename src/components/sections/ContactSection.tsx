"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { Button, buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function ContactSection() {
  const { copy } = usePreferences();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 rounded-[16px] border border-border bg-surface p-6 sm:p-10 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs tracking-[0.01em] text-fg-muted">
                {profile.handle} · PENS
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-serif text-3xl font-normal leading-[1.1] tracking-[-0.025em] text-balance text-fg-primary sm:text-4xl"
              >
                {copy.contact.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-pretty text-fg-secondary sm:text-base">
                {copy.contact.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={`${buttonVariants({ variant: "primary" })} group`}
              >
                <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span>{copy.contact.githubCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>

              {profile.email && (
                <Button variant="secondary" onClick={handleCopyEmail}>
                  {copied ? (
                    <Check
                      className="h-4 w-4 text-accent-ink"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy
                      className="h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {copied ? copy.contact.emailCopied : copy.contact.copyEmail}
                  </span>
                </Button>
              )}

              {profile.socials.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`${buttonVariants({ variant: "secondary" })} group`}
                >
                  <span>{social.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
