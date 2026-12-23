"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github } from "lucide-react";
import { usePreferences } from "@/components/providers/AppProviders";
import { Reveal } from "@/components/layout/Reveal";
import { Button, buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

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
      className="scroll-mt-20 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2
                id="contact-heading"
                className="text-2xl font-medium tracking-[-0.02em] text-fg-primary sm:text-3xl"
              >
                {copy.contact.heading}
              </h2>
              <p className="mt-3 max-w-xl text-fg-secondary">
                {copy.contact.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonVariants({ variant: "primary" })}
                >
                  <Github className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>{copy.contact.githubCta}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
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
                      <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    )}
                    <span>
                      {copied ? copy.contact.emailCopied : copy.contact.copyEmail}
                    </span>
                  </Button>
                )}
              </div>
            </div>

            <div className="border-t border-border pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="font-mono text-xs text-fg-muted">
                {copy.contact.selectedRepos}
              </p>
              <ul className="mt-3 space-y-2">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 items-center justify-between rounded-[10px] border border-border bg-bg px-3.5 text-sm text-fg-secondary transition-colors hover:border-border-strong hover:text-fg-primary"
                    >
                      <span>{project.title}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-fg-muted"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
