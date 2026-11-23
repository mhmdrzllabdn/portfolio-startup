"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Images,
  Layers,
  Wrench,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { projectsData } from "@/data/projects";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const pklScreenshots = [
  {
    src: "/images/arsip-beranda.png",
    label: "Archive Dashboard",
    caption: "Main archive overview showing document categories, quick stats, and recent internship records.",
  },
  {
    src: "/images/arsip-unggah.png",
    label: "Document Upload Form",
    caption: "Form interface for uploading and categorizing PKL documents with validation.",
  },
  {
    src: "/images/pkl-structure-setup.png",
    label: "System Architecture",
    caption: "Project setup showing the decoupled client-server structure and environment configuration.",
  },
  {
    src: "/images/pkl-structure-backend.png",
    label: "Backend & Prisma ORM",
    caption: "Node.js/Express controllers, RBAC middleware, and the 8-entity Prisma database schema.",
  },
  {
    src: "/images/pkl-structure-frontend.png",
    label: "Frontend Pages",
    caption: "React application structure with role-protected routes and modular UI components.",
  },
];

export default function SelectedProjects() {
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const primaryProject = projectsData[0];
  const secondaryProjects = projectsData.slice(1);
  const activeShot = pklScreenshots[activeShotIdx];

  return (
    <section
      id="projects"
      className="bg-[#FAFAFA] text-black py-16 sm:py-24 md:py-28 border-b border-neutral-200"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 flex">
        {/* Left Vertical Gutter */}
        <div className="hidden md:flex flex-col justify-between items-center pr-6 lg:pr-8 py-8 border-r border-neutral-200 select-none flex-shrink-0 w-14 lg:w-16">
          <span className="text-[11px] font-mono tracking-widest text-neutral-400 font-semibold">
            03
          </span>
          <span className="vertical-lr text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-medium hover:text-black transition-colors whitespace-nowrap">
            Selected Projects
          </span>
          <span className="text-[11px] font-mono text-neutral-400">Work</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0 pl-0 sm:pl-6 md:pl-10 lg:pl-12">
          {/* Header */}
          <RevealOnScroll>
            <div className="mb-10 sm:mb-14">
              <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-2 sm:mb-3">
                Real Work &amp; Learning Projects
              </p>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-black tracking-tight leading-tight">
                Selected Projects
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-neutral-600 mt-3 sm:mt-4 max-w-3xl leading-relaxed font-sans">
                Here are the projects I&apos;ve actually built and learned from. Each one taught me something practical about structuring data, writing cleaner code, and solving real workflow problems.
              </p>
            </div>
          </RevealOnScroll>

          {/* Featured Case Study: PKL Digital Archive Platform */}
          {primaryProject && (
            <RevealOnScroll delayMs={60}>
              <article className="bg-white border border-neutral-200 shadow-xs mb-10 sm:mb-12 overflow-hidden">
                {/* Top Project Banner */}
                <div className="px-5 sm:px-8 py-4 bg-neutral-900 text-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 bg-white text-black text-[10px] font-mono font-bold uppercase">
                      FEATURED PROJECT 01
                    </span>
                    <span className="text-xs font-mono text-neutral-300 uppercase">
                      {primaryProject.category}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-neutral-400">
                    {primaryProject.year}
                  </span>
                </div>

                <div className="p-5 sm:p-8 lg:p-10">
                  {/* Title & Overview */}
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-neutral-200">
                    <div className="max-w-3xl">
                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-black tracking-tight">
                        {primaryProject.title}
                      </h3>
                      <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-sans mt-3">
                        {primaryProject.description}
                      </p>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
                      <Link
                        href={`/projects/${primaryProject.slug}`}
                        className="inline-flex items-center gap-2 bg-black hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider px-5 py-3 transition-colors"
                      >
                        <span>Full Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      {primaryProject.repoUrl && (
                        <a
                          href={primaryProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-neutral-300 hover:border-black bg-white text-black text-xs font-semibold tracking-wider px-4 py-3 transition-colors"
                        >
                          <GithubIcon className="w-4 h-4" />
                          <span>GitHub Profile</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Interactive Screenshot Gallery + Problem/Approach */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 sm:pt-8 items-start">
                    {/* Left: Actual Screenshots Viewer (7 cols) */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 uppercase font-semibold">
                          <Images className="w-3.5 h-3.5 text-black" />
                          Actual Project Screenshots ({activeShotIdx + 1} / {pklScreenshots.length})
                        </span>
                        <span className="text-xs font-mono text-black font-semibold">
                          {activeShot.label}
                        </span>
                      </div>

                      {/* Main Screenshot Frame */}
                      <div className="relative aspect-[16/10] w-full bg-neutral-100 border border-neutral-200 overflow-hidden shadow-2xs">
                        <Image
                          src={activeShot.src}
                          alt={`${primaryProject.title} — ${activeShot.label}`}
                          fill
                          className="object-cover object-top transition-all duration-300"
                          sizes="(max-width: 1024px) 100vw, 58vw"
                        />
                      </div>

                      <p className="text-xs text-neutral-600 font-sans bg-neutral-50 border border-neutral-200 px-3.5 py-2.5">
                        <strong className="text-black font-semibold">{activeShot.label}:</strong>{" "}
                        {activeShot.caption}
                      </p>

                      {/* Thumbnail Switcher */}
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {pklScreenshots.map((shot, idx) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setActiveShotIdx(idx)}
                            className={`p-2 text-left border transition-all cursor-pointer ${
                              activeShotIdx === idx
                                ? "bg-black text-white border-black font-semibold"
                                : "bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-black"
                            }`}
                          >
                            <span className="block text-[10px] font-mono opacity-70">
                              0{idx + 1}
                            </span>
                            <span className="block text-[11px] font-sans truncate">
                              {shot.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Right: Problem, Approach, Features & Tech (5 cols) */}
                    <div className="lg:col-span-5 space-y-6">
                      <div className="p-4 sm:p-5 bg-neutral-50 border border-neutral-200 space-y-2">
                        <h4 className="text-xs font-mono font-bold text-black uppercase tracking-wider">
                          The Problem It Addresses
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-sans">
                          {primaryProject.problem}
                        </p>
                      </div>

                      <div className="p-4 sm:p-5 bg-neutral-50 border border-neutral-200 space-y-2">
                        <h4 className="text-xs font-mono font-bold text-black uppercase tracking-wider">
                          My Development Approach
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-sans">
                          {primaryProject.solution}
                        </p>
                      </div>

                      {/* Main Features */}
                      <div>
                        <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-wider mb-3">
                          Main Features Built
                        </h4>
                        <ul className="space-y-2">
                          {[
                            "Categorized upload system for internship letters, reports, and evaluation sheets",
                            "Role-based access for Admins, Supervising Teachers, Students, and Alumni",
                            "Supervisor review workflow with status tracking (Pending, Approved, Revision)",
                            "Instant search and filtering by registration ID, title, department, or class",
                            "Relational database schema with 8 tables and activity audit logging",
                          ].map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 font-sans"
                            >
                              <CheckCircle2 className="w-4 h-4 text-black flex-shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies Used */}
                      <div className="pt-4 border-t border-neutral-200">
                        <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-black" />
                          <span>Technologies Used</span>
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {primaryProject.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 bg-neutral-100 border border-neutral-200 text-xs font-mono text-neutral-800 font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          )}

          {/* Secondary Row: Personal Portfolio Project + Honest Placeholder for Future Project */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {secondaryProjects.map((project, idx) => (
              <RevealOnScroll key={project.id} delayMs={100 + idx * 60}>
                <article className="bg-white border border-neutral-200 hover:border-black transition-colors p-5 sm:p-7 flex flex-col justify-between h-full shadow-xs">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
                      <span className="font-bold text-black">PROJECT 0{idx + 2}</span>
                      <span>{project.category} · {project.year}</span>
                    </div>

                    <div className="relative aspect-[16/9] bg-neutral-100 border border-neutral-200 overflow-hidden">
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 1024px) 100vw, 45vw"
                      />
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-heading font-bold text-black tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-sans mt-2">
                        {project.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="p-3 bg-neutral-50 border border-neutral-200">
                        <span className="block text-[10px] font-mono font-bold text-neutral-500 uppercase mb-1">
                          Why I Built It
                        </span>
                        <p className="text-xs text-neutral-700 leading-relaxed font-sans">
                          {project.problem}
                        </p>
                      </div>
                      <div className="p-3 bg-neutral-50 border border-neutral-200">
                        <span className="block text-[10px] font-mono font-bold text-neutral-500 uppercase mb-1">
                          How I Built It
                        </span>
                        <p className="text-xs text-neutral-700 leading-relaxed font-sans">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 bg-neutral-100 border border-neutral-200 text-[11px] font-mono text-neutral-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-xs font-mono font-bold text-black hover:underline inline-flex items-center gap-1"
                    >
                      <span>READ PROJECT DETAILS</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <div className="flex items-center gap-3">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-600 hover:text-black"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>GitHub Repo</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-neutral-600 hover:text-black"
                        >
                          <span>Live Site</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            ))}

            {/* Honest Next Project Placeholder Card */}
            <RevealOnScroll delayMs={180}>
              <article className="bg-neutral-50/80 border border-dashed border-neutral-300 p-5 sm:p-7 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-neutral-500">
                    <span className="inline-flex items-center gap-1.5 font-bold text-neutral-700">
                      <Wrench className="w-3.5 h-3.5" />
                      UPCOMING PROJECT SLOT
                    </span>
                    <span className="bg-neutral-200 text-neutral-700 px-2 py-0.5 text-[10px] font-bold">
                      IN PROGRESS
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-black tracking-tight">
                      More Projects Coming Soon
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans mt-2">
                      I prefer keeping this portfolio honest rather than filling it with fictional sample apps. As I finish building and documenting new web applications, I&apos;ll add their screenshots, write-ups, and repository links right here.
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-neutral-200 space-y-2">
                    <span className="block text-[10px] font-mono font-bold text-neutral-500 uppercase">
                      What I&apos;m Currently Experimenting With
                    </span>
                    <ul className="space-y-1.5 text-xs text-neutral-700 font-sans">
                      <li>• Building full-stack CRUD applications with Next.js, React, and PostgreSQL</li>
                      <li>• Improving database schema design and REST API authentication flows</li>
                      <li>• Exploring cleaner UI patterns for data-heavy web dashboards</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-neutral-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-neutral-500 flex items-center gap-1.5">
                    <FolderGit2 className="w-3.5 h-3.5" />
                    Check my latest commits on GitHub
                  </span>
                  <a
                    href="https://github.com/mhmdrzllabdn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-black hover:underline inline-flex items-center gap-1"
                  >
                    <span>@mhmdrzllabdn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
