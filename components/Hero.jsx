"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import Particles from "./Particles";

const words = ["Informatics Student", "Frontend Developer"];
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseTime = 2000;

export default function Hero() {
    const [textIndex, setTextIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let timer;
        const currentWord = words[textIndex];

        if (isDeleting) {
            if (displayText.length > 0) {
                timer = setTimeout(() => {
                    setDisplayText(currentWord.substring(0, displayText.length - 1));
                }, deletingSpeed);
            } else {
                setIsDeleting(false);
                setTextIndex((prev) => (prev + 1) % words.length);
            }
        } else {
            if (displayText.length < currentWord.length) {
                timer = setTimeout(() => {
                    setDisplayText(currentWord.substring(0, displayText.length + 1));
                }, typingSpeed);
            } else {
                timer = setTimeout(() => {
                    setIsDeleting(true);
                }, pauseTime);
            }
        }

        return () => clearTimeout(timer);
    }, [displayText, isDeleting, textIndex]);

    return (
        <section className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden">
            {/* Background Particles */}
            <Particles
                particleColors={["#ffffff", "#06b6d4"]}
                count={100}
                pixelRatio={1}
                speed={0.5}
            />

            <div className="z-10 text-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xl md:text-2xl text-cyan-400 font-medium tracking-wide mb-4 fira-code">
                        Hello, I'm
                    </h2>
                    <h1 className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-100 to-slate-500 mb-6">
                        Adriano Bawan
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="h-8 md:h-12"
                >
                    <p className="text-xl md:text-3xl text-slate-400 fira-code">
                        <span className="text-cyan-400">&gt;</span> {displayText}
                        <span className="animate-pulse">|</span>
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="mt-12 flex flex-col md:flex-row gap-4 justify-center items-center"
                >
                    <Link
                        href="/projects"
                        className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg fira-code shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all"
                    >
                        View Projects
                    </Link>

                    <Link
                        href="/contact"
                        className="px-8 py-3 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/10 font-bold rounded-lg fira-code transition-all"
                    >
                        Contact Me
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
