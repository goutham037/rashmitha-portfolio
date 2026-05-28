"use client";

import { Check } from "lucide-react";
import { aboutContent, stats } from "@/lib/content";
import { CountUp } from "@/components/ui/CountUp";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionScroll } from "@/components/ui/SectionScroll";
import { SectionTypeHeader } from "@/components/ui/SectionTypeHeader";
import { Tilt3D } from "@/components/ui/Tilt3D";

export function About() {
  return (
    <SectionScroll
      id="about"
      className="section-water-alt py-16 sm:py-20 md:py-28"
      ariaLabelledby="about-heading"
    >
      <div className="relative z-[1] mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionTypeHeader
              label={aboutContent.label}
              title={aboutContent.heading}
              titleId="about-heading"
            />

            <ScrollReveal className="mt-8" delay={0.08} variant="tilt3d">
              <p className="font-medium leading-relaxed text-muted">
                {aboutContent.bio}
              </p>
            </ScrollReveal>

            <ScrollReveal className="mt-4" delay={0.12} variant="left">
              <p className="font-medium leading-relaxed text-muted">
                {aboutContent.bioExtended}
              </p>
            </ScrollReveal>

            <ScrollReveal className="mt-8" delay={0.16} variant="up">
              <h3 className="text-sm font-bold uppercase tracking-wide text-text">
                What I focus on
              </h3>
              <ul className="mt-4 space-y-3">
                {aboutContent.focusAreas.map((area, i) => (
                  <ScrollReveal key={area} delay={0.04 * i} variant="pop3d">
                    <li className="flex gap-3">
                      <Check
                        className="mt-0.5 shrink-0 text-accent"
                        size={18}
                        strokeWidth={2.5}
                        aria-hidden
                      />
                      <span className="text-sm font-semibold text-muted">
                        {area}
                      </span>
                    </li>
                  </ScrollReveal>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={0.08 + i * 0.1} variant="pop3d">
                <Tilt3D intensity={5}>
                  <article
                    className="card-hover rounded-xl border border-border bg-white p-6 shadow-[var(--card-shadow)]"
                    data-cursor-hover
                    data-touch-hover
                  >
                    <p className="text-3xl font-bold text-text md:text-4xl">
                      {stat.type === "count" ? (
                        <CountUp
                          end={stat.value}
                          suffix={stat.suffix}
                          decimals={stat.decimals}
                        />
                      ) : (
                        <span>{stat.display}</span>
                      )}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-muted">
                      {stat.label}
                    </p>
                  </article>
                </Tilt3D>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
      <div className="section-divider mx-auto mt-16 max-w-6xl px-6 md:px-8" aria-hidden />
    </SectionScroll>
  );
}
