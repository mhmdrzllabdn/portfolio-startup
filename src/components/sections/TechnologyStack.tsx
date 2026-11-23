"use client";

import React, { useState, useMemo } from "react";
import { Search, X, Layers, ExternalLink } from "lucide-react";
import { technologiesData } from "@/data/technologies";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function TechnologyStack() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { key: "all", label: "ALL (15)" },
    { key: "frontend", label: "FRONTEND" },
    { key: "backend", label: "BACKEND" },
    { key: "database", label: "DATABASE" },
    { key: "tool", label: "TOOLS" },
  ];

  // Single deduplicated list filtered by search and category
  const filteredTechnologies = useMemo(() => {
    const seenNames = new Set<string>();
    let list = technologiesData.filter((t) => {
      const key = t.name.toLowerCase();
      if (seenNames.has(key)) return false;
      seenNames.add(key);
      return true;
    });

    if (selectedCategory !== "all") {
      list = list.filter((t) => t.category === selectedCategory);
    }

    const q = searchQuery.toLowerCase().trim();
    if (!q) return list;

    return list.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        (t.group || "").toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q))
    );
  }, [searchQuery, selectedCategory]);

  return (
    <section id="technologies" className="bg-[#FAFAFA] text-black border-b border-neutral-200 relative overflow-hidden py-16 sm:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 flex relative">
        {/* Left Vertical Editorial Gutter */}
        <div className="hidden md:flex flex-col justify-between items-center pr-6 lg:pr-8 py-8 border-r border-neutral-200 select-none flex-shrink-0 w-14 lg:w-16">
          <div className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-semibold">
            08
          </div>
          <div className="vertical-lr text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-medium hover:text-black transition-colors whitespace-nowrap">
            Technologies
          </div>
          <div className="text-[11px] font-mono text-neutral-400 font-semibold tracking-wider">
            TOOLS
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0 pl-0 sm:pl-6 md:pl-10 lg:pl-12">
          <RevealOnScroll>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-neutral-200 mb-6 sm:mb-8">
              <div>
                <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-2 sm:mb-3">
                  Languages, Frameworks &amp; Tools
                </p>
                <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading font-extrabold text-black tracking-tight leading-tight">
                  Technologies I Use
                </h2>
                <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mt-2 sm:mt-3 leading-relaxed font-sans">
                  These are the languages, frameworks, databases, and tools I&apos;ve actually used while building my web projects and learning how full-stack applications work.
                </p>
              </div>

              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
                {categories.map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`px-3 py-1.5 text-xs font-mono border transition-all cursor-pointer whitespace-nowrap active:scale-95 ${
                      selectedCategory === cat.key
                        ? "bg-black text-white border-black font-semibold shadow-xs"
                        : "bg-white text-neutral-600 border-neutral-200 hover:border-black"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          {/* Search Bar & Count */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mb-6">
            <div className="relative max-w-md w-full">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search technologies"
                placeholder="Search by name or use case (e.g., React, PostgreSQL, PHP, Git)..."
                className="w-full bg-white border border-neutral-200 focus:border-black pl-10 pr-9 py-2.5 text-xs text-black placeholder-neutral-400 focus:outline-none transition-colors shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="text-xs font-mono text-neutral-500">
              SHOWING <strong className="text-black">{filteredTechnologies.length}</strong> OF{" "}
              <strong className="text-black">{technologiesData.length}</strong> TECHNOLOGIES
            </div>
          </div>

          {/* Technology Cards Grid (Single Non-Duplicated Display) */}
          <div className="animate-fadeIn">
            {filteredTechnologies.length === 0 ? (
              <div className="p-8 sm:p-12 text-center border border-dashed border-neutral-300 bg-white my-4">
                <Layers className="w-8 h-8 text-neutral-400 mx-auto mb-2" />
                <p className="text-sm font-semibold text-black">
                  No technologies matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="mt-4 px-4 py-2 bg-black text-white text-xs font-semibold tracking-wider hover:bg-neutral-800 active:scale-95 transition-all cursor-pointer"
                >
                  SHOW ALL TECHNOLOGIES
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {filteredTechnologies.map((tech) => (
                  <a
                    key={tech.id}
                    href={tech.documentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-card p-5 bg-white hover:bg-neutral-50 border border-neutral-200 hover:border-black flex flex-col justify-between group shadow-xs cursor-pointer active:scale-[0.99]"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 mb-2.5">
                        <span className="uppercase font-semibold tracking-wider">
                          {tech.group}
                        </span>
                        {tech.badge && (
                          <span className="bg-neutral-100 text-neutral-800 px-2 py-0.5 border border-neutral-200 text-[10px] font-mono font-semibold">
                            {tech.badge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between">
                        <h3 className="font-heading font-extrabold text-base sm:text-lg text-black tracking-tight">
                          {tech.name}
                        </h3>
                        <ExternalLink className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black transition-colors" />
                      </div>
                    </div>

                    {tech.description && (
                      <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed mt-3 pt-3 border-t border-neutral-100">
                        {tech.description}
                      </p>
                    )}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Footnote */}
          <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-neutral-500">
            <span>ALWAYS LEARNING AND EXPERIMENTING WITH NEW WEB TOOLS AS PROJECTS REQUIRE THEM.</span>
            <span className="text-neutral-400 text-[10px] uppercase font-semibold">
              FRONTEND · BACKEND · DATABASE · TOOLS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
