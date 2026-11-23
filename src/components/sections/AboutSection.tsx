"use client";

import React from "react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#FAFAFA] text-black py-16 sm:py-24 md:py-28 border-b border-neutral-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 flex">
        {/* Left Gutter */}
        <div className="hidden md:flex flex-col justify-between items-center pr-6 lg:pr-8 py-8 border-r border-neutral-200 select-none flex-shrink-0 w-14 lg:w-16">
          <span className="text-[11px] font-mono tracking-widest text-neutral-400 font-semibold">04</span>
          <span className="vertical-lr text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-medium hover:text-black transition-colors whitespace-nowrap">
            About Me
          </span>
          <span className="text-[11px] font-mono text-neutral-400">Bio</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 pl-0 sm:pl-6 md:pl-10 lg:pl-12">
          <RevealOnScroll>
            <div className="mb-10 sm:mb-14">
              <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-2 sm:mb-3">
                Background &amp; Story
              </p>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-black tracking-tight leading-tight">
                A Little About Me
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
            {/* Personal Story Text */}
            <RevealOnScroll delayMs={60} className="lg:col-span-7">
              <div className="space-y-4 sm:space-y-5 text-neutral-700 text-sm sm:text-base leading-relaxed font-sans">
                <p>
                  I&apos;m <strong className="text-black font-semibold">Muhammad Rizal Abidin</strong>—most people call me <strong className="text-black font-semibold">Rizal</strong>—a web developer from Gresik, Indonesia, who enjoys learning how technology can solve everyday problems.
                </p>
                <p>
                  My interest in web development grew out of curiosity about how the websites and apps we use every day actually work behind the scenes. Instead of only reading tutorials, I found that I learn best by experimenting with code and building projects of my own from scratch.
                </p>
                <p>
                  One project that has been a major learning experience for me is building a <strong className="text-black font-semibold">digital archive platform for student internship (PKL) records</strong>. Working on it introduced me to how different layers of an application fit together—from designing relational database tables and handling file uploads to building screens that teachers and students can use without confusion.
                </p>
                <p>
                  Right now, I&apos;m continuing to sharpen my skills with React, TypeScript, Node.js, and SQL databases. I still have plenty to learn, and that&apos;s honestly what makes web development exciting to me. Every project gives me a chance to figure out something new and get better at building software that genuinely helps people.
                </p>
              </div>
            </RevealOnScroll>

            {/* Quick Facts Table */}
            <RevealOnScroll delayMs={120} className="lg:col-span-5">
              <div className="space-y-4 sm:space-y-5">
                <h3 className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
                  At a Glance
                </h3>
                <div className="border border-neutral-200 divide-y divide-neutral-200 bg-white shadow-xs">
                  {[
                    { label: "Name", value: "Muhammad Rizal Abidin" },
                    { label: "Based In", value: "Gresik, East Java, Indonesia" },
                    { label: "Role", value: "Web Developer" },
                    { label: "Key Project", value: "PKL Digital Archive Platform" },
                    { label: "Currently Exploring", value: "Full-Stack React, Next.js & SQL" },
                    { label: "Languages", value: "Indonesian & English" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between px-3.5 sm:px-4 py-3 hover:bg-neutral-50 transition-colors gap-3"
                    >
                      <span className="text-[11px] sm:text-xs font-mono text-neutral-500 uppercase tracking-wider flex-shrink-0">
                        {row.label}
                      </span>
                      <span className="text-xs sm:text-sm text-black font-medium text-right font-sans">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Working Principles: How I Approach My Work */}
          <RevealOnScroll delayMs={160}>
            <div className="mt-12 sm:mt-20 pt-8 sm:pt-10 border-t border-neutral-200">
              <div className="mb-6 sm:mb-8">
                <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-1.5">
                  Working Mindset
                </p>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-black tracking-tight">
                  How I Approach My Work
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
                {[
                  {
                    num: "01",
                    title: "Learn by Building",
                    desc: "Reading documentation is helpful, but concepts really click for me when I build something real. Trying things out, hitting bugs, and fixing them is how I understand how a technology actually works.",
                  },
                  {
                    num: "02",
                    title: "Keep Things Understandable",
                    desc: "Whether it's the folder structure in my code or the buttons on a webpage, I try to keep things simple and clear. If I open a project months later—or someone else uses the interface—it shouldn't feel confusing.",
                  },
                  {
                    num: "03",
                    title: "Improve Along the Way",
                    desc: "Every project teaches me what I could do better next time. I treat each build as a step forward—refining how I structure databases, write components, and handle edge cases as my skills grow.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="editorial-card space-y-3 p-5 sm:p-6 bg-white border border-neutral-200 hover:border-black shadow-xs"
                  >
                    <span className="text-[10px] font-mono text-neutral-400 block font-bold">
                      [{item.num}]
                    </span>
                    <h4 className="text-base font-heading font-bold text-black">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
