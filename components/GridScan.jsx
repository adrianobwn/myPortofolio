"use client";

import { motion } from "framer-motion";

export default function GridScan() {
    return (
        <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-slate-950">
            {/* Grid Pattern */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, #334155 1px, transparent 1px),
                        linear-gradient(to bottom, #334155 1px, transparent 1px)
                    `,
                    backgroundSize: "40px 40px",
                }}
            />

            {/* Scan Line */}
            <motion.div
                className="absolute w-full h-[5px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 shadow-[0_0_15px_2px_rgba(6,182,212,0.4)]"
                initial={{ top: "-10%" }}
                animate={{ top: "110%" }}
                transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />

            {/* Radial Vignette for depth */}
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at center, transparent 0%, #020617 90%)" }}></div>
        </div>
    );
}
