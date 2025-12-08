"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "../data/projects";

export default function ProjectGrid() {
    // Show ALL projects in grid, or maybe just non-featured? 
    // Usually "Show More" implies showing the rest. 
    // Or we can show ALL to be safe. Let's show ALL for complete overview.
    // Or, to avoid duplication, show only those NOT in featured?
    // User said "Show All Projects". I will show ALL for clarity.

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 w-full max-w-6xl mx-auto px-4">
            {projects.map((project) => (
                <div
                    key={project.id}
                    className="group bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 rounded-xl p-6 transition-all hover:bg-slate-900/80 flex flex-col"
                >
                    {/* Image / Mockup Placeholder for Grid */}
                    <div className="w-full h-32 bg-slate-950/50 rounded-lg mb-4 overflow-hidden border border-slate-800 relative group-hover:border-slate-700 transition-colors">
                        {project.image ? (
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                            />
                        ) : null}
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-950" style={{ display: project.image ? 'none' : 'flex' }}>
                            <span className="text-slate-600 fira-code text-xs">Preview</span>
                        </div>
                    </div>

                    <div className="flex justify-between items-start mb-2">
                        <div className={`p-2 rounded-lg ${project.color} bg-opacity-20`}>
                            <span className="text-cyan-400 fira-code text-xs font-bold">
                                {project.tech[0]}
                            </span>
                        </div>
                        {project.isFeatured && (
                            <span className="text-xs text-amber-400 fira-code border border-amber-400/30 px-2 py-0.5 rounded">
                                Featured
                            </span>
                        )}
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-6 flex-grow line-clamp-3">
                        {project.shortDesc}
                    </p>

                    <div className="mt-auto pt-4 border-t border-slate-800 flex justify-between items-center">
                        <div className="flex gap-2">
                            {/* Small tech pills */}
                            {project.tech.slice(1, 3).map(t => (
                                <span key={t} className="text-[10px] text-slate-500 border border-slate-800 px-1 rounded">
                                    {t}
                                </span>
                            ))}
                            {project.tech.length > 3 && (
                                <span className="text-[10px] text-slate-500 px-1">+</span>
                            )}
                        </div>
                        <Link
                            href={`/projects/${project.slug}`}
                            className="text-cyan-400 hover:text-white transition-colors flex items-center gap-1 text-sm font-medium"
                        >
                            Details <ArrowRight size={14} />
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    );
}
