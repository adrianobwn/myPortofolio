"use client";

import { useState } from "react";
import ProjectSwap from "./ProjectSwap";
import ProjectGrid from "./ProjectGrid";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function ProjectsSection() {
    const [showAll, setShowAll] = useState(false);

    return (
        <section id="projects" className="min-h-screen py-16 sm:py-24 px-4 sm:px-6 flex flex-col items-center relative z-10">
            <div className="mb-12 text-center">
                <h1 className="text-3xl sm:text-4xl font-bold mb-4 fira-code text-cyan-400">
                    Featured Projects
                </h1>
                <p className="text-slate-400 max-w-lg mx-auto">
                    A collection of my academic and personal projects.
                </p>
            </div>

            <div className="w-full max-w-4xl mx-auto mt-8 mb-16">
                <ProjectSwap />
            </div>

            {/* Expandable Grid Section */}
            <div className="w-full flex flex-col items-center">
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="flex items-center gap-2 px-6 py-3 bg-slate-900 border border-slate-800 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 rounded-lg transition-all mb-8 group"
                >
                    <span className="fira-code font-medium">
                        {showAll ? "Hide All Projects" : "Show All Projects"}
                    </span>
                    {showAll ? (
                        <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" />
                    ) : (
                        <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
                    )}
                </button>

                {showAll && (
                    <div className="w-full animate-in fade-in slide-in-from-top-4 duration-500">
                        <ProjectGrid />
                    </div>
                )}
            </div>
        </section>
    );
}
