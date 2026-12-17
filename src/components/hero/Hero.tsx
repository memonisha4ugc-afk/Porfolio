"use client";

import React from "react";
import Image from "next/image";
import { PROFILE } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[92vh] sm:min-h-screen grid place-items-center pt-24 pb-16 px-4 sm:px-6 overflow-hidden bg-warm-bg"
    >
      {/* Background Large Outlined MONISHA Typography */}
      <div
        className="pointer-events-none absolute right-2 top-1/2 z-20 hidden -translate-y-1/2 select-none md:flex"
        aria-hidden="true"
      >
        <span className="rotate-360 text-[clamp(1rem,3vw,3rem)] font-black uppercase tracking-tight text-outline-subtle opacity-70 [writing-mode:vertical-rl]">
          MONISHA
        </span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:pr-12 lg:gap-16">

        {/* Portrait Centrepiece Container */}
        <div className="group relative my-2 w-full max-w-85 sm:my-4 sm:max-w-100 md:max-w-none">
          <div className="relative aspect-4/5 sm:aspect-3/4 w-full rounded-2xl overflow-hidden bg-soft border border-black/15 shadow-xl transition-all duration-300">
            <Image
              src={PROFILE.portraitUrl}
              alt="Portrait of Nagarethan Monisha"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 45vw"
              className="object-cover select-none"
            />
          </div>
        </div>

        <div className="text-center md:text-left">
        {/* Eyebrow Label */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[11px] font-mono uppercase tracking-widest text-secondary shadow-2xs sm:text-xs">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
          <span>{PROFILE.eyebrow}</span>
        </div>

        {/* Main Heading */}
        <h1 className="mt-2 max-w-3xl text-3xl font-bold leading-[1.12] tracking-tight text-primary sm:text-4xl md:text-5xl lg:text-6xl font-(family-name:--font-poppins)">
          Building digital experiences with{" "}
          <span className="font-medium text-primary/90">code, creativity,</span>{" "}
          and curiosity.
        </h1>

        {/* Introduction Copy */}
        <p className="mt-5 max-w-2xl text-sm font-normal leading-relaxed text-secondary sm:text-base md:text-lg">
          {PROFILE.heroIntro}
        </p>

        {/* Clear Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 md:justify-start lg:flex-nowrap">
          <Button
            href="#projects"
            variant="primary"
            size="md"
            icon={<ArrowDown className="w-4 h-4" />}
            className="whitespace-nowrap"
          >
            Explore My Work
          </Button>

          <Button
            href="#contact"
            variant="secondary"
            size="md"
            className="whitespace-nowrap"
          >
            Let's Connect
          </Button>

        </div>
        </div>
      </div>
    </section>
  );
}
