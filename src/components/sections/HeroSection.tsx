"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: xPct * 10, y: yPct * 10 });

    const mouseX = ((e.clientX - rect.left) / rect.width) * 100;
    const mouseY = ((e.clientY - rect.top) / rect.height) * 100;
    heroRef.current.style.setProperty("--mouse-x", `${mouseX}%`);
    heroRef.current.style.setProperty("--mouse-y", `${mouseY}%`);
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="bg-[#FAFAFA] text-black pt-20 sm:pt-28 md:pt-32 border-b border-neutral-200 relative overflow-hidden group/hero"
    >
      {/* Interactive Soft Ambient Spotlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-0 group-hover/hero:opacity-100 transition-opacity duration-700 hidden md:block"
        style={{
          background: `radial-gradient(circle 600px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(0, 0, 0, 0.025), transparent 70%)`,
        }}
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 flex relative">
        {/* Left Vertical Editorial Gutter */}
        <div className="hidden md:flex flex-col justify-between items-center pr-6 lg:pr-8 py-8 border-r border-neutral-200 select-none flex-shrink-0 w-14 lg:w-16">
          <div className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-semibold">
            01
          </div>
          <div className="vertical-lr text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-medium hover:text-black transition-colors whitespace-nowrap">
            Introduction
          </div>
          <div className="text-[11px] font-mono text-neutral-400 font-semibold tracking-wider">
            ID
          </div>
        </div>

        {/* Main Hero Body */}
        <div className="flex-1 min-w-0 pl-0 sm:pl-6 md:pl-10 lg:pl-12 pt-3 sm:pt-8 pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-end">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col justify-between self-stretch pb-8 sm:pb-14 pt-2">
              <div>
                {/* Personal Greeting Badge */}
                <RevealOnScroll delayMs={30}>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-neutral-200 text-xs font-mono text-neutral-700 mb-5 sm:mb-6 shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-600" />
                    <span className="font-semibold text-black">Hi, I&apos;m Rizal.</span>
                    <span className="text-neutral-300">|</span>
                    <span className="inline-flex items-center gap-1 text-neutral-500">
                      <MapPin className="w-3 h-3" />
                      Gresik, Indonesia
                    </span>
                  </div>
                </RevealOnScroll>

                {/* Main Headline */}
                <RevealOnScroll delayMs={70}>
                  <div className="mb-5 sm:mb-7">
                    <h1 className="font-heading font-extrabold text-3xl sm:text-5xl md:text-6xl xl:text-[64px] text-neutral-950 tracking-[-0.03em] leading-[1.08]">
                      I turn ideas into websites and applications that people can actually use.
                    </h1>
                  </div>
                </RevealOnScroll>

                {/* Supporting Content */}
                <RevealOnScroll delayMs={130}>
                  <div className="space-y-3.5 max-w-2xl mb-8 sm:mb-10 font-sans">
                    <p className="text-sm sm:text-base md:text-lg text-neutral-700 font-normal leading-relaxed">
                      I&apos;m <strong className="font-semibold text-black">Muhammad Rizal Abidin</strong>, a web developer from Gresik, Indonesia. I enjoy building websites, exploring how applications work under the hood, and turning ideas into something real through code.
                    </p>
                    <p className="text-xs sm:text-sm md:text-base text-neutral-600 font-normal leading-relaxed">
                      Most of my recent work revolves around web-based tools—like a digital archive platform I built for managing internship (PKL) records—where clean data organization and a straightforward interface really matter.
                    </p>
                  </div>
                </RevealOnScroll>

                {/* Primary & Secondary CTAs (All screens) */}
                <RevealOnScroll delayMs={170}>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-8">
                    <a
                      href="#projects"
                      className="inline-flex items-center justify-center gap-2.5 bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold tracking-wide py-3.5 px-6 transition-all active:scale-[0.98] shadow-xs group"
                    >
                      <span>Explore My Projects</span>
                      <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                    </a>
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center gap-2 bg-white hover:bg-neutral-100 border border-neutral-300 hover:border-black text-black text-xs sm:text-sm font-semibold tracking-wide py-3.5 px-6 transition-all active:scale-[0.98] group"
                    >
                      <span>Get in Touch</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </RevealOnScroll>
              </div>

              {/* Bottom Quick Summary Strip */}
              <RevealOnScroll delayMs={210}>
                <div className="hidden sm:flex items-center justify-between pt-6 border-t border-neutral-200/80 text-xs font-mono text-neutral-500">
                  <span>CURRENT FOCUS: FULL-STACK WEB APPLICATIONS &amp; ARCHIVE SYSTEMS</span>
                  <a
                    href="#what-i-build"
                    className="text-neutral-700 hover:text-black font-semibold underline underline-offset-4 decoration-neutral-300 hover:decoration-black transition-colors"
                  >
                    What I Like to Build ↓
                  </a>
                </div>
              </RevealOnScroll>
            </div>

            {/* Right: Portrait Image */}
            <div className="lg:col-span-5 relative flex items-end justify-center self-end w-full">
              <RevealOnScroll delayMs={100} className="w-full">
                <div
                  style={{
                    transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)`,
                    transition: "transform 0.25s cubic-bezier(0.2, 0, 0.2, 1)",
                  }}
                  className="relative w-full max-w-[280px] sm:max-w-[400px] lg:max-w-none mx-auto aspect-[3/4] flex items-end justify-center overflow-hidden group"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-neutral-200/40 via-transparent to-transparent pointer-events-none z-10"
                  />
                  <Image
                    src="/images/reza-portrait-editorial.jpg"
                    alt="Portrait of Muhammad Rizal Abidin, Web Developer from Gresik, Indonesia"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 40vw"
                    className="object-contain object-bottom mix-blend-multiply filter contrast-105 group-hover:scale-[1.02] transition-all duration-700 ease-out select-none pointer-events-none"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-6 sm:h-10 bg-gradient-to-t from-[#FAFAFA] to-transparent pointer-events-none z-20" />
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
