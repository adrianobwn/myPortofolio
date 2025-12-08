"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "../../../data/projects";
import { notFound } from "next/navigation";

export default function ProjectDetail({ params }) {
    // Unwrap params using React.use()
    const { slug } = use(params);

    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen pt-32 pb-16 px-6 text-slate-300 relative z-10">
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <Link
                    href="/#projects"
                    className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 transition-colors fira-code text-sm"
                >
                    <ArrowLeft size={16} />
                    <span>Back to Projects</span>
                </Link>

                {/* Header */}
                <div className="mb-12">
                    <div className="w-full relative h-64 md:h-96 bg-slate-900 border border-slate-800 rounded-xl mb-8 overflow-hidden group">
                        {/* Use next/image if image exists, else fallback */}
                        {project.image ? (
                            // Note: In a real app, you'd import Image from next/image. 
                            // For now assuming we can use img tag or verify next/image usage
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                onError={(e) => { e.target.onerror = null; e.target.parentNode.children[1].style.display = 'flex'; e.target.style.display = 'none'; }}
                            />
                        ) : null}

                        {/* Fallback/Placeholder if no image or error */}
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-900" style={{ display: project.image ? 'none' : 'flex' }}>
                            <span className="text-slate-600 fira-code">Project Preview</span>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 fira-code">
                        {project.title}
                    </h1>
                    <div className="flex flex-wrap gap-3">
                        {project.tech.map((t) => (
                            <span
                                key={t}
                                className="px-3 py-1 bg-slate-900 border border-slate-800 text-cyan-400 text-sm rounded fira-code"
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Content */}
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="md:col-span-2 space-y-6">
                        <h2 className="text-2xl font-bold text-white fira-code">
                            <span className="text-cyan-400">#</span> Overview
                        </h2>
                        <p className="leading-relaxed text-lg text-slate-400">
                            {project.fullDesc}
                        </p>

                        <div className="pt-8 flex gap-4">
                            {project.demoLink && project.demoLink !== "#" && (
                                <a
                                    href={project.demoLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg transition-colors fira-code"
                                >
                                    Live Demo
                                </a>
                            )}
                            {project.repoLink && project.repoLink !== "#" && (
                                <a
                                    href={project.repoLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold py-3 px-8 rounded-lg transition-colors fira-code"
                                >
                                    GitHub Repo
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-white fira-code">
                            <span className="text-cyan-400">#</span> Key Features
                        </h2>
                        <ul className="space-y-3">
                            {project.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3 text-slate-400">
                                    <span className="mt-1.5 w-1.5 h-1.5 bg-cyan-500 rounded-full flex-shrink-0"></span>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    );
}
