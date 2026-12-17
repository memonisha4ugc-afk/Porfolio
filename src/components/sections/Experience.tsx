"use client";

import React, { useMemo, useState } from "react";
import { EDUCATION, LEADERSHIP, VOLUNTEERING } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowRight } from "lucide-react";

type JourneyCategory = "All" | "Leadership" | "Volunteering" | "Education";

interface UnifiedJourneyItem {
  id: string;
  category: "Leadership" | "Volunteering" | "Education";
  titleOrRole: string;
  organizationOrInst: string;
  period: string;
  description: string;
}

export function Experience() {
  const [activeTab, setActiveTab] = useState<JourneyCategory>("All");

  const journeyItems = useMemo(() => {
    const items: UnifiedJourneyItem[] = [];

    LEADERSHIP.forEach((item, idx) => {
      items.push({
        id: `leadership-${idx}`,
        category: "Leadership",
        titleOrRole: item.role,
        organizationOrInst: item.organization,
        period: item.period,
        description: item.description,
      });
    });

    VOLUNTEERING.forEach((item, idx) => {
      items.push({
        id: `volunteering-${idx}`,
        category: "Volunteering",
        titleOrRole: item.role,
        organizationOrInst: item.event,
        period: item.period,
        description: item.description,
      });
    });

    EDUCATION.forEach((item, idx) => {
      items.push({
        id: `education-${idx}`,
        category: "Education",
        titleOrRole: item.degree,
        organizationOrInst: item.institution,
        period: item.period,
        description: item.description ?? "",
      });
    });

    return items;
  }, []);

  const filteredItems =
    activeTab === "All"
      ? journeyItems
      : journeyItems.filter((item) => item.category === activeTab);

  return (
    <section
      id="experience"
      aria-label="Experience, Leadership & Journey"
      className="py-24 sm:py-32 px-4 sm:px-6 max-w-7xl mx-auto border-t border-black/5"
    >
      <Reveal>
        <SectionHeading
          title="Experience, leadership & activities"
          subtitle="A snapshot of my education, leadership, and community involvement."
        />
      </Reveal>

      <div className="mb-10 flex flex-wrap gap-2">
        {(["All", "Leadership", "Volunteering", "Education"] as JourneyCategory[]).map(
          (category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveTab(category)}
              className={`rounded-full px-4 py-2 text-xs font-mono transition-colors ${
                activeTab === category
                  ? "bg-primary text-warm-bg"
                  : "border border-black/10 bg-white/70 text-secondary hover:bg-white"
              }`}
            >
              {category}
            </button>
          )
        )}
      </div>

      <div className="relative ml-3 border-l border-black/10 sm:ml-4">
        {filteredItems.map((item, index) => (
          <Reveal key={item.id} delayMs={(index % 4) * 80}>
            <TimelineItem
              index={String(index + 1).padStart(2, "0")}
              category={item.category}
              titleOrRole={item.titleOrRole}
              organizationOrInst={item.organizationOrInst}
              period={item.period}
              description={item.description}
            />
          </Reveal>
        ))}
      </div>

      <Reveal delayMs={150} className="mt-14">
        <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-primary p-8 text-warm-bg sm:p-10 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-warm-bg/60">
              Looking Forward
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-warm-bg sm:text-3xl">
              What&apos;s next?
            </h3>
            <p className="text-sm leading-relaxed text-warm-bg/70">
              Seeking undergraduate internships, junior software development positions, and collaborative tech initiatives where I can contribute full-stack engineering, UX design, and diligent problem-solving.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-warm-bg px-5 py-3 text-sm font-medium text-primary transition-colors hover:bg-white"
          >
            Let&apos;s connect
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
