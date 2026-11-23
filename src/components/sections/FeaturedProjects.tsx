"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SolutionDetailModal, { SolutionDetail } from "@/components/modals/SolutionDetailModal";

const solutions: SolutionDetail[] = [
  {
    id: "digitalisasi-arsip",
    number: "01",
    title: "Digital Archive Systems",
    subtitle: "Document Storage & Search",
    description:
      "Paper folders and scattered spreadsheets make it easy to lose track of important records. I like building web-based archives where documents can be uploaded, categorized, and found in seconds.",
    coverImage: "/images/arsip-beranda.png",
    concept:
      "When internship letters, reports, and evaluation sheets are kept in physical binders, finding a single student's file takes way too long. Putting those records in a relational database keeps everything in one searchable place.",
    approach:
      "I built a document workflow covering category tags, registration numbers, upload timestamps, and instant keyword filtering so staff and students don't have to dig through folders manually.",
    features: [
      "Document categorization for incoming letters, reports, and certificates",
      "Instant search by registration code, student name, or document title",
      "Status tracking from initial submission to supervisor verification",
      "Clean dashboard overview for teachers and administrators",
    ],
    systemHighlights: [
      { label: "Focus", value: "Document Archiving" },
      { label: "Database", value: "MySQL / PostgreSQL" },
      { label: "Key Feature", value: "Instant Search & Filter" },
      { label: "Use Case", value: "PKL Internship Records" },
    ],
  },
  {
    id: "pengelolaan-informasi",
    number: "02",
    title: "Web Applications",
    subtitle: "Forms, Data Tables & Workflows",
    description:
      "I enjoy building web apps that actually do something useful—handling form submissions, validating user inputs, managing user roles, and turning messy processes into step-by-step screens.",
    coverImage: "/images/pkl-structure-setup.png",
    concept:
      "A web application needs more than static pages. It has to connect what the user clicks on screen with backend logic, database tables, and permission checks so different users only see what they're supposed to.",
    approach:
      "In my PKL archive project, I separated the React frontend from the Node.js/Express API, used Prisma ORM to manage 8 database tables, and added role-based access for admins, supervisors, and students.",
    features: [
      "Role-based access control (Admin, Supervisor, Student, Alumni)",
      "REST API endpoints with input validation and authentication checks",
      "Relational database modeling with Prisma ORM and PostgreSQL",
      "Protected file uploads for PDF internship reports",
    ],
    systemHighlights: [
      { label: "Backend", value: "Node.js & Express" },
      { label: "Database", value: "PostgreSQL & Prisma" },
      { label: "Frontend", value: "React + Vite" },
      { label: "Auth", value: "JWT & Role Guards" },
    ],
  },
  {
    id: "pengembangan-website",
    number: "03",
    title: "Interface & User Experience",
    subtitle: "Clean Layouts & Readable Screens",
    description:
      "No matter how good the backend is, people interact with the screen in front of them. I focus on building interfaces where buttons are where you expect them, tables are easy to scan, and pages work nicely on mobile.",
    coverImage: "/images/arsip-unggah.png",
    concept:
      "When someone opens a form or a dashboard, they shouldn't need a manual to figure out what to click next. Clear headings, sensible spacing, and helpful error messages make a huge difference.",
    approach:
      "I design layouts mobile-first using Tailwind CSS, test forms with real input scenarios, and make sure tables, modals, and navigation menus feel natural on both phones and laptops.",
    features: [
      "Clear data tables and summary cards that are easy to read at a glance",
      "Upload forms with clear field labels and helpful validation messages",
      "Responsive navigation and layouts tested across mobile and desktop",
      "Visual status badges so users immediately know if a file is pending or approved",
    ],
    systemHighlights: [
      { label: "Styling", value: "Tailwind CSS & CSS3" },
      { label: "Components", value: "Tables, Forms & Modals" },
      { label: "Responsiveness", value: "Mobile & Desktop" },
      { label: "Goal", value: "Clarity & Ease of Use" },
    ],
  },
];

export default function FeaturedProjects() {
  const [selectedSolution, setSelectedSolution] = useState<SolutionDetail | null>(null);

  return (
    <section id="what-i-build" className="bg-[#FAFAFA] text-black py-16 sm:py-24 md:py-28 border-b border-neutral-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 flex">
        {/* Left Gutter */}
        <div className="hidden md:flex flex-col justify-between items-center pr-6 lg:pr-8 py-8 border-r border-neutral-200 select-none flex-shrink-0 w-14 lg:w-16">
          <span className="text-[11px] font-mono tracking-widest text-neutral-400 font-semibold">02</span>
          <span className="vertical-lr text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-medium hover:text-black transition-colors whitespace-nowrap">
            What I Build
          </span>
          <span className="text-[11px] font-mono text-neutral-400">3 Areas</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 pl-0 sm:pl-6 md:pl-10 lg:pl-12">
          {/* Section Header */}
          <RevealOnScroll>
            <div className="mb-10 sm:mb-16">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2 sm:mb-3">
                <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
                  Focus Areas
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono font-bold bg-neutral-200/80 text-neutral-800 px-2 py-0.5">
                  <Sparkles className="w-3 h-3 text-black" />
                  CLICK ANY CARD TO TRY THE INTERACTIVE PREVIEW
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-black tracking-tight leading-tight">
                What I Like to Build
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-neutral-600 mt-3 sm:mt-4 max-w-3xl leading-relaxed font-sans">
                I enjoy working on projects where code solves a real, tangible problem—whether that&apos;s replacing a pile of paper folders with a searchable archive, building a full-stack web app, or crafting an interface that feels effortless to navigate.
              </p>
            </div>
          </RevealOnScroll>

          {/* 3 Area Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8">
            {solutions.map((item, idx) => (
              <RevealOnScroll key={item.id} delayMs={idx * 80}>
                <div
                  onClick={() => setSelectedSolution(item)}
                  className="editorial-card bg-white border border-neutral-200 hover:border-black flex flex-col justify-between h-full group shadow-xs cursor-pointer active:scale-[0.99] relative overflow-hidden"
                >
                  {/* Image Frame with Zoom Effect */}
                  <div className="relative aspect-[16/10] bg-neutral-100 overflow-hidden border-b border-neutral-200">
                    <Image
                      src={item.coverImage}
                      alt={item.title}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 text-[11px] font-mono text-black font-bold border border-neutral-200 shadow-xs">
                      {item.number}
                    </div>

                    <div className="absolute top-3 right-3 bg-black text-white px-2 py-1 text-[10px] font-mono font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 shadow-md">
                      <span>INTERACTIVE PREVIEW</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-7 flex flex-col justify-between flex-1 space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                        <span className="uppercase tracking-wider">{item.subtitle}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-heading font-bold text-black tracking-tight group-hover:underline decoration-neutral-300 underline-offset-4">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans pt-1">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 sm:pt-4 border-t border-neutral-100 flex items-center justify-between text-[11px] font-mono text-neutral-500">
                      <span className="text-neutral-400">INTERACTIVE WALKTHROUGH</span>
                      <span className="font-bold text-black group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1 text-[10px] sm:text-[11px]">
                        OPEN PREVIEW →
                      </span>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Detail & Simulation Modal */}
      <SolutionDetailModal
        solution={selectedSolution}
        onClose={() => setSelectedSolution(null)}
      />
    </section>
  );
}
