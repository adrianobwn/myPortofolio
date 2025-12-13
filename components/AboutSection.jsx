"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import profileImage from "../app/image.png";
import { Download } from "lucide-react";

export default function AboutSection() {
    return (
        <section id="about" className="min-h-screen py-16 sm:py-24 px-4 sm:px-6 text-slate-300 relative z-10">
            <div className="max-w-6xl mx-auto">
                {/* Intro Section */}
                <div className="flex flex-col md:flex-row gap-12 items-start mb-20">
                    {/* Left Column: Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="w-full md:w-1/3 md:sticky md:top-24"
                    >
                        <div className="aspect-[3/4] w-full bg-slate-900 border-2 border-slate-800 rounded-xl overflow-hidden relative shadow-2xl">
                            <Image
                                src={profileImage}
                                alt="Adriano"
                                className="object-cover"
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </div>
                        <a
                            href="/cv.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 text-white font-medium rounded-lg fira-code transition-all group"
                        >
                            <Download size={18} className="group-hover:text-cyan-400 transition-colors" />
                            <span>View / Download CV</span>
                        </a>
                    </motion.div>

                    {/* Right Column: Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="w-full md:w-2/3"
                    >
                        <h1 className="text-3xl md:text-4xl font-bold mb-6 fira-code text-white">
                            <span className="text-cyan-400">&gt;</span> WhoAmI.exe
                        </h1>

                        <div className="space-y-4 mb-12 text-lg leading-relaxed text-slate-400">
                            <p>
                                Computer Science Student (5th Semester, Diponegoro University) with a core focus on
                                Front-End Development and UI/UX Design. Possesses a solid foundational understanding
                                of HTML, CSS, alongside developing design proficiency using Figma.
                            </p>
                            <p>
                                Practical experience was gained through an e-commerce project, providing exposure to the
                                Laravel framework and basic database integration. Demonstrates a high commitment to
                                continuous learning, supported by proven teamwork and discipline skills, eager to
                                transition technical capabilities into an entry-level development role.
                            </p>
                        </div>

                        {/* Education Section */}
                        <div className="mb-12">
                            <h2 className="text-xl md:text-2xl font-bold mb-6 fira-code text-white flex items-center gap-2">
                                <span className="text-cyan-400">./</span>Education
                            </h2>
                            <div className="space-y-8 border-l-2 border-slate-800 ml-3 pl-8 relative">
                                <div className="relative">
                                    <span className="absolute -left-[39px] top-1.5 w-5 h-5 bg-slate-950 border-2 border-cyan-500 rounded-full"></span>
                                    <h3 className="text-xl font-bold text-white mb-1">Diponegoro University</h3>
                                    <p className="text-cyan-400 fira-code text-sm mb-2">Semarang, Indonesia | Aug 2023 - Present</p>
                                    <p className="text-slate-300 font-medium mb-2">Bachelor of Computer Science</p>
                                    <ul className="list-disc list-outside ml-4 space-y-1 text-slate-400 text-sm marker:text-cyan-500">
                                        <li>Strong interest in Front-End Development & UI/UX Design.</li>
                                        <li>Completed Human-Computer Interaction course & varied CS projects.</li>
                                        <li>Key Coursework: Software Engineering, Database Systems, Web Development, Data Structures, Algorithms, Computer Networks.</li>
                                    </ul>
                                </div>
                                <div className="relative">
                                    <span className="absolute -left-[39px] top-1.5 w-5 h-5 bg-slate-950 border-2 border-slate-700 rounded-full"></span>
                                    <h3 className="text-xl font-bold text-white mb-1">SMA Yayasan Pupuk Kaltim</h3>
                                    <p className="text-slate-500 fira-code text-sm mb-2">Bontang, Indonesia | July 2020 – 2023</p>
                                    <p className="text-slate-400">Natural Sciences Department (IPA)</p>
                                </div>
                            </div>
                        </div>

                        {/* Experience Section */}
                        <div className="mb-12">
                            <h2 className="text-xl md:text-2xl font-bold mb-6 fira-code text-white flex items-center gap-2">
                                <span className="text-cyan-400">./</span>Experience
                            </h2>
                            <div className="space-y-6">
                                {/* Billiard Reservation */}
                                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 sm:p-6 hover:border-cyan-500/30 transition-colors">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                        <h3 className="text-base sm:text-lg font-bold text-white">Billiard Reservation System</h3>
                                        <span className="text-xs fira-code px-2 py-1 bg-slate-800 rounded text-cyan-400 w-fit">Nov 2024 – Dec 2024</span>
                                    </div>
                                    <p className="text-slate-300 text-sm mb-4 font-medium">Frontend Developer & UI/UX Designer</p>
                                    <ul className="list-disc list-outside ml-4 space-y-2 text-slate-400 text-sm marker:text-cyan-500">
                                        <li>Built a modern web-based billiard table reservation system using <strong>React.js</strong>, <strong>Node.js/Express</strong>, and <strong>MariaDB</strong>.</li>
                                        <li>Developed separate portals for customers and admins with real-time table availability tracking.</li>
                                        <li>Implemented interactive admin dashboard with table management, promotion handling, and revenue analytics.</li>
                                        <li>Designed responsive UI with <strong>Tailwind CSS</strong> for seamless user experience across devices.</li>
                                    </ul>
                                </div>

                                {/* Klinik Sehat */}
                                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 sm:p-6 hover:border-cyan-500/30 transition-colors">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                        <h3 className="text-base sm:text-lg font-bold text-white">Klinik Sehat - Healthcare Queue System</h3>
                                        <span className="text-xs fira-code px-2 py-1 bg-slate-800 rounded text-cyan-400 w-fit">Nov 2024 – Dec 2024</span>
                                    </div>
                                    <p className="text-slate-300 text-sm mb-4 font-medium">Frontend Developer</p>
                                    <ul className="list-disc list-outside ml-4 space-y-2 text-slate-400 text-sm marker:text-cyan-500">
                                        <li>Developed a clinic queue management system using <strong>Laravel</strong> with fully functional admin panel.</li>
                                        <li>Implemented online registration, queue tracking, and real-time notification system.</li>
                                        <li>Deployed the application to <strong>Railway</strong> cloud platform for production use.</li>
                                    </ul>
                                </div>

                                {/* E-HimaVote */}
                                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 sm:p-6 hover:border-cyan-500/30 transition-colors">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                                        <h3 className="text-base sm:text-lg font-bold text-white">E-HimaVote - Mobile Voting Application</h3>
                                        <span className="text-xs fira-code px-2 py-1 bg-slate-800 rounded text-cyan-400 w-fit">Nov 2024 – Dec 2024</span>
                                    </div>
                                    <p className="text-slate-300 text-sm mb-4 font-medium">Mobile Developer</p>
                                    <ul className="list-disc list-outside ml-4 space-y-2 text-slate-400 text-sm marker:text-cyan-500">
                                        <li>Built a mobile voting app for student organization elections using <strong>React Native</strong> and <strong>Expo</strong>.</li>
                                        <li>Integrated <strong>Firebase</strong> for user authentication and real-time vote counting.</li>
                                        <li>Designed intuitive UI for seamless voting experience with real-time result updates.</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Skills Section */}
                        <div>
                            <h2 className="text-2xl font-bold mb-6 fira-code text-white flex items-center gap-2">
                                <span className="text-cyan-400">./</span>Skills
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <SkillCard title="Hard Skills" skills={["Python", "Java", "C++", "JavaScript", "HTML/CSS", "MySQL", "Git/GitHub", "Figma"]} />
                                <SkillCard title="Soft Skills" skills={["Communication", "Teamwork", "Problem Solving", "Critical Thinking", "Time Management"]} />
                            </div>
                            <div className="mt-6">
                                <h3 className="text-sm fira-code text-slate-500 mb-3">Languages</h3>
                                <div className="flex flex-wrap gap-2 md:gap-4">
                                    <span className="px-3 py-1 bg-slate-900 border border-slate-800 rounded text-sm text-slate-300">Bahasa Indonesia (Native)</span>
                                    <span className="px-3 py-1 bg-slate-900 border border-slate-800 rounded text-sm text-slate-300">English (Basic)</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function SkillCard({ title, skills }) {
    return (
        <div className="bg-slate-900/30 border border-slate-800 rounded-xl p-5 hover:bg-slate-900/50 transition-colors">
            <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-800 pb-2">{title}</h3>
            <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-slate-800 text-cyan-400 text-xs rounded fira-code">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}
