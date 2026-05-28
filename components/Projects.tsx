"use client";

import { projects } from "@/lib/content";
import { projectIconMap } from "@/lib/icons";
import { LucideIconDisplay } from "@/components/ui/LucideIcon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionScroll } from "@/components/ui/SectionScroll";
import { SectionTypeHeader } from "@/components/ui/SectionTypeHeader";
import { Tilt3D } from "@/components/ui/Tilt3D";

export function Projects() {
  return (
    <SectionScroll
      id="projects"
      className="section-water-alt py-16 sm:py-20 md:py-28"
      ariaLabelledby="projects-heading"
    >
      <div className="relative z-[1] mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <SectionTypeHeader
          label="Projects"
          title="Selected Work"
          titleId="projects-heading"
          description="Hands-on builds across NLP, automation, forecasting, and data quality—each designed to be demo-ready with clear technical depth."
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
          {projects.map((project, i) => {
            const Icon = projectIconMap[project.icon];
            return (
              <li key={project.title}>
                <ScrollReveal delay={i * 0.08} variant="pop3d">
                  <Tilt3D intensity={8}>
                    <article
                      className="card-hover group relative overflow-hidden rounded-[14px] border border-border bg-white p-7 shadow-[var(--card-shadow)]"
                      data-cursor-hover
                      data-touch-hover
                    >
                      <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-badge-bg">
                        {Icon ? (
                          <LucideIconDisplay icon={Icon} size={20} />
                        ) : null}
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-text">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-muted">
                        {project.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <li key={t}>
                            <span className="rounded border border-border px-2 py-0.5 font-mono text-[11px] font-semibold text-text">
                              {t}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Tilt3D>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="section-divider mx-auto mt-16 max-w-6xl px-6 md:px-8" aria-hidden />
    </SectionScroll>
  );
}
