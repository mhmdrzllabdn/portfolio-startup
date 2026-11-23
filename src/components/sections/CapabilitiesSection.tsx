"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

interface Service {
  title: string;
  desc: string;
  details: string[];
}

const services: Service[] = [
  {
    title: "Website Development",
    desc: "I can help create websites for personal projects, school or campus organizations, and small businesses. My focus is on making information easy to find and making sure the site works smoothly on different devices.",
    details: [
      "Personal portfolio sites, organization pages, and business profile websites",
      "Clear page navigation so visitors can find what they need quickly",
      "Contact forms and essential interactive sections",
      "Clean code that is straightforward to update when your content changes",
    ],
  },
  {
    title: "Web Application Development",
    desc: "I enjoy building applications that do more than just display text and images. This includes features like managing records, organizing data in tables, handling file uploads, and creating dashboards for everyday tasks.",
    details: [
      "Document archive systems and digital record management (like my PKL Archive project)",
      "Data tables with search, category filtering, and status badges",
      "Forms with input validation connected to a MySQL or PostgreSQL database",
      "Role-based login pages for admins, staff, or regular users",
    ],
  },
  {
    title: "UI Implementation",
    desc: "If you already have a layout idea, wireframe, or design reference, I can turn it into a working web interface using HTML, CSS, Tailwind CSS, and React.",
    details: [
      "Translating design layouts or sketches into responsive web pages",
      "Building reusable React components with Tailwind CSS or Bootstrap",
      "Making sure text, buttons, and spacing look right on both phones and laptops",
      "Adding subtle, clean interactions like modals, tabs, and accordions",
    ],
  },
  {
    title: "Website Improvement",
    desc: "Already have a website that feels messy on mobile, has broken layouts, or needs a new section? I can help tidy up the interface, fix frontend bugs, and add new pages.",
    details: [
      "Fixing layout issues on mobile screens and tablets",
      "Updating page content, images, or adding new sections to an existing site",
      "Cleaning up confusing navigation menus or form inputs",
      "Improving page structure and basic technical SEO metadata",
    ],
  },
];

export default function CapabilitiesSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="services" className="bg-[#FAFAFA] text-black py-16 sm:py-24 md:py-28 border-b border-neutral-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 flex">
        {/* Left Gutter */}
        <div className="hidden md:flex flex-col justify-between items-center pr-6 lg:pr-8 py-8 border-r border-neutral-200 select-none flex-shrink-0 w-14 lg:w-16">
          <span className="text-[11px] font-mono tracking-widest text-neutral-400 font-semibold">05</span>
          <span className="vertical-lr text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-medium hover:text-black transition-colors whitespace-nowrap">
            Services
          </span>
          <span className="text-[11px] font-mono text-neutral-400">4 Areas</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 pl-0 sm:pl-6 md:pl-10 lg:pl-12">
          <RevealOnScroll>
            <div className="mb-10 sm:mb-16">
              <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-2 sm:mb-3">
                Services
              </p>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-black tracking-tight leading-tight">
                What I Can Help With
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-3 max-w-2xl font-sans leading-relaxed">
                Here are the areas where I can help based on the tools and projects I&apos;ve actually worked with—from building a new website from scratch to setting up a web app for managing records.
              </p>
            </div>
          </RevealOnScroll>

          {/* Services Accordion */}
          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200 bg-white shadow-xs">
            {services.map((svc, idx) => {
              const isOpen = openIdx === idx;
              return (
                <RevealOnScroll key={svc.title} delayMs={idx * 50}>
                  <div>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className={`w-full flex items-center justify-between p-4 sm:p-6 text-left group hover:bg-neutral-50 active:bg-neutral-100 transition-colors cursor-pointer min-h-[56px] ${
                        isOpen ? "bg-neutral-50/70" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3 sm:gap-6 pr-3">
                        <span className="text-xs font-mono text-neutral-400 tabular-nums w-5 sm:w-6 flex-shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="text-sm sm:text-lg font-heading font-bold text-black group-hover:text-black transition-colors">
                            {svc.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-neutral-600 font-sans mt-1 leading-relaxed">
                            {svc.desc}
                          </p>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-400 flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-black" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pb-5 sm:pb-6 pl-11 sm:pl-18 pr-4 sm:pr-8 animate-accordionDown">
                        <ul className="space-y-2 pt-3 border-t border-neutral-100">
                          {svc.details.map((d) => (
                            <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-700 font-sans">
                              <span className="text-neutral-400 mt-0.5">—</span>
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
