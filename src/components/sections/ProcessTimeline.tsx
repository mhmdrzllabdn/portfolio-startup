"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

interface Phase {
  step: string;
  phaseName: string;
  headline: string;
  objective: string;
  deliverables: string[];
  tooling: string[];
  checkPoint: string;
}

const phases: Phase[] = [
  {
    step: "01",
    phaseName: "Understanding the Idea",
    headline: "Talking through what you want to build and why.",
    objective:
      "Before writing any code, we talk about what the website or app is supposed to do, who will use it, and what pages or features are actually needed right now.",
    deliverables: [
      "A clear list of the pages and features we need to build",
      "Notes on who will use the website (e.g., visitors, students, or admins)",
      "A rough timeline so we both know what to expect",
    ],
    tooling: ["WhatsApp", "Google Meet", "Notes & Sketches"],
    checkPoint: "We both agree on what we're building and which features come first.",
  },
  {
    step: "02",
    phaseName: "Planning the Structure",
    headline: "Sketching out the pages, navigation, and database tables.",
    objective:
      "I map out how the pages connect to each other, what the layout should look like, and—if the project stores data—how the database tables should be organized.",
    deliverables: [
      "Page layout structure and navigation menu flow",
      "Database table design (if your project needs to save records or accounts)",
      "Agreement on the visual look, colors, and typography",
    ],
    tooling: ["Wireframe Sketches", "Database Diagrams", "Design References"],
    checkPoint: "The page flow and data structure make sense before coding starts.",
  },
  {
    step: "03",
    phaseName: "Building the Website",
    headline: "Writing the code and connecting the features.",
    objective:
      "This is where I turn the plan into a working website—coding the frontend pages, setting up forms and backend routes, and connecting the database if needed.",
    deliverables: [
      "Responsive frontend pages built with React, Next.js, or HTML/CSS",
      "Working forms, data tables, and backend API connections",
      "Regular progress updates so you can see the site taking shape",
    ],
    tooling: ["Visual Studio Code", "React / Next.js", "Tailwind CSS", "Git & GitHub"],
    checkPoint: "The main pages and features are running and ready to be tested.",
  },
  {
    step: "04",
    phaseName: "Testing and Fixing",
    headline: "Trying everything out on mobile and desktop and fixing bugs.",
    objective:
      "I test the website across different screen sizes, try submitting forms with missing or unusual inputs, and fix any layout glitches or broken links that come up.",
    deliverables: [
      "Checking how every page looks on phone, tablet, and laptop screens",
      "Testing forms, search bars, and buttons to make sure they work properly",
      "Fixing bugs and polishing spacing or text readability",
    ],
    tooling: ["Browser DevTools", "Mobile & Desktop Testing"],
    checkPoint: "Pages load cleanly, forms validate properly, and nothing feels broken on mobile.",
  },
  {
    step: "05",
    phaseName: "Final Review",
    headline: "Going over the finished website together and launching it.",
    objective:
      "We review the completed website together to make sure nothing was missed, put it live on the web (or hand over the source code), and go over how to use it.",
    deliverables: [
      "Walkthrough of the finished website and its features",
      "Deploying the site live or handing over the project files and repository",
      "Simple instructions on how to manage or update your content",
    ],
    tooling: ["Vercel / Web Hosting", "GitHub Repository", "Handover Notes"],
    checkPoint: "You're happy with the result and comfortable using the website.",
  },
];

export default function ProcessTimeline() {
  const [selectedPhaseIndex, setSelectedPhaseIndex] = useState<number>(0);
  const activePhase = phases[selectedPhaseIndex];

  return (
    <section id="process" className="bg-[#FAFAFA] text-black border-b border-neutral-200 relative overflow-hidden py-16 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 flex relative">
        {/* Left Vertical Editorial Gutter */}
        <div className="hidden md:flex flex-col justify-between items-center pr-6 lg:pr-8 py-8 border-r border-neutral-200 select-none flex-shrink-0 w-14 lg:w-16">
          <div className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-semibold">
            06
          </div>
          <div className="vertical-lr text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-medium hover:text-black transition-colors whitespace-nowrap">
            Process
          </div>
          <div className="text-[11px] font-mono text-neutral-400 font-semibold tracking-wider">
            5 STEPS
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 pl-0 sm:pl-6 md:pl-10 lg:pl-12">
          <RevealOnScroll>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-neutral-200 mb-8 sm:mb-12">
              <div>
                <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-2 sm:mb-3">
                  Step by Step
                </p>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading font-extrabold text-black tracking-tight leading-tight">
                  My Development Process
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mt-2 sm:mt-3 leading-relaxed font-sans">
                  I like to keep the development process simple and transparent. Here&apos;s how I usually take a project from an initial conversation to a finished website.
                </p>
              </div>

              {/* Progress Indicator */}
              <div className="text-xs font-mono text-neutral-500 bg-white px-3.5 py-2 border border-neutral-200 self-start lg:self-auto shadow-xs">
                STEP <span className="font-bold text-black">{activePhase.step}</span> OF 05
              </div>
            </div>
          </RevealOnScroll>

          {/* Stepper Navigation Track */}
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-3 mb-6 sm:mb-8">
            {phases.map((p, idx) => {
              const isCurrent = selectedPhaseIndex === idx;
              return (
                <button
                  key={p.step}
                  type="button"
                  onClick={() => setSelectedPhaseIndex(idx)}
                  className={`p-3 sm:p-4 text-left border transition-all cursor-pointer active:scale-[0.98] ${
                    isCurrent
                      ? "bg-black text-white border-black shadow-xs"
                      : "bg-white text-neutral-700 border-neutral-200 hover:border-black hover:text-black"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
                    <span className="text-neutral-400">
                      STEP {p.step}
                    </span>
                    {isCurrent && <span className="text-[9px] bg-white text-black px-1 font-bold">SELECTED</span>}
                  </div>
                  <h3 className="font-heading font-bold text-xs sm:text-sm tracking-tight line-clamp-1">
                    {p.phaseName}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Active Step Card */}
          <div
            key={activePhase.step}
            className="bg-white border border-neutral-200 p-5 sm:p-8 lg:p-10 shadow-xs relative animate-fadeIn"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200 mb-6 sm:mb-8">
              <div>
                <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest block mb-1">
                  STAGE {activePhase.step}
                </span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-black tracking-tight">
                  {activePhase.phaseName}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1 font-sans">
                  {activePhase.headline}
                </p>
              </div>

              {/* Navigation controls */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  disabled={selectedPhaseIndex === 0}
                  onClick={() => setSelectedPhaseIndex((prev) => Math.max(0, prev - 1))}
                  className="px-3 py-1.5 border border-neutral-200 text-xs font-mono disabled:opacity-30 disabled:pointer-events-none hover:border-black active:scale-95 transition-all"
                >
                  ← PREVIOUS
                </button>
                <button
                  type="button"
                  disabled={selectedPhaseIndex === phases.length - 1}
                  onClick={() => setSelectedPhaseIndex((prev) => Math.min(phases.length - 1, prev + 1))}
                  className="px-3 py-1.5 bg-black text-white text-xs font-mono disabled:opacity-30 disabled:pointer-events-none hover:bg-neutral-800 active:scale-95 transition-all flex items-center gap-1"
                >
                  <span>NEXT STEP</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Grid Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 space-y-5 sm:space-y-6">
                <div>
                  <h4 className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest font-bold mb-2">
                    WHAT HAPPENS IN THIS STEP
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-sans">
                    {activePhase.objective}
                  </p>
                </div>

                <div className="p-4 bg-neutral-50 border border-neutral-200">
                  <div className="flex items-center gap-2 mb-1.5 text-xs font-mono text-black font-bold uppercase">
                    <Compass className="w-4 h-4 text-neutral-900 flex-shrink-0" />
                    <span>BEFORE MOVING ON</span>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed font-sans">
                    {activePhase.checkPoint}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest block font-bold mb-2">
                    TOOLS USED
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activePhase.tooling.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono bg-neutral-100 text-neutral-800 border border-neutral-200 px-2.5 py-1 font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: What Gets Done */}
              <div className="lg:col-span-7 lg:border-l lg:border-neutral-200 lg:pl-8 space-y-3 sm:space-y-4">
                <h4 className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest font-bold mb-2">
                  WHAT WE COVER
                </h4>
                <div className="space-y-2.5 sm:space-y-3">
                  {activePhase.deliverables.map((del, i) => (
                    <div
                      key={i}
                      className="p-3 sm:p-3.5 bg-neutral-50 border border-neutral-200 flex items-start gap-3 text-xs sm:text-sm text-neutral-900"
                    >
                      <CheckCircle2 className="w-4 h-4 text-neutral-900 flex-shrink-0 mt-0.5" />
                      <span className="font-medium font-sans">{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
