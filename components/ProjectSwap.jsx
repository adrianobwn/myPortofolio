"use client";

import { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { projects } from "../data/projects";

export default function ProjectSwap() {
    const [cards, setCards] = useState(projects.filter(p => p.isFeatured));

    const removeCard = (id) => {
        setCards((pv) => {
            const newCards = [...pv];
            const index = newCards.findIndex((c) => c.id === id);
            if (index === -1) return newCards;

            // Move to back
            const [removed] = newCards.splice(index, 1);
            return [removed, ...newCards];
        });
    };

    return (
        <div className="relative h-[420px] sm:h-[500px] w-[85vw] sm:w-full max-w-md mx-auto flex items-center justify-center">
            {cards.map((card, index) => {
                return (
                    <Card
                        key={card.id}
                        card={card}
                        index={index}
                        total={cards.length}
                        removeCard={removeCard}
                    />
                );
            })}
            <div className="absolute -bottom-12 text-slate-500 text-sm fira-code">
                &lt; Swipe to navigate /&gt;
            </div>
        </div>
    );
}

const Card = ({ card, index, total, removeCard }) => {
    const x = useMotionValue(0);
    const opacity = useTransform(x, [-200, 0, 200], [0, 1, 0]);
    const rotate = useTransform(x, [-200, 200], [-18, 18]);

    // Only the top card (last in array) is draggable
    const isFront = index === total - 1;

    const handleDragEnd = (_, info) => {
        if (Math.abs(info.offset.x) > 100) {
            removeCard(card.id);
        }
    };

    return (
        <motion.div
            style={{
                zIndex: index,
                x: isFront ? x : 0,
                opacity: isFront ? opacity : 1,
                rotate: isFront ? rotate : 0,
                scale: 1 - (total - 1 - index) * 0.05,
                y: -(total - 1 - index) * 10,
            }}
            drag={isFront ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className={`absolute top-0 left-0 w-full h-[370px] sm:h-[450px] ${card.color} border border-slate-700 rounded-xl p-4 sm:p-6 shadow-xl flex flex-col justify-between cursor-grab active:cursor-grabbing hover:border-cyan-500/50 transition-colors`}
        >
            <div>
                {/* Image / Mockup Placeholder */}
                <div className="w-full h-28 sm:h-40 bg-slate-950/50 rounded-lg mb-4 sm:mb-6 overflow-hidden border border-slate-800 relative group">
                    {card.image ? (
                        <img
                            src={card.image}
                            alt={card.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                        />
                    ) : null}
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950" style={{ display: card.image ? 'none' : 'flex' }}>
                        <span className="text-slate-600 fira-code text-xs">Project Preview</span>
                    </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 fira-code">
                    {card.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {card.shortDesc}
                </p>
            </div>

            <div>
                <div className="flex flex-wrap gap-2 mb-6">
                    {card.tech.map((t) => (
                        <span
                            key={t}
                            className="px-2 py-1 bg-slate-800 text-cyan-400 text-xs rounded fira-code border border-slate-700"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-700">
                    <span className="fira-code text-xs text-slate-500">0{card.id}</span>
                    <Link
                        href={`/projects/${card.slug}`}
                        className="text-white hover:text-cyan-400 transition-colors bg-slate-800 p-2 rounded-full border border-slate-600 hover:border-cyan-500 flex items-center justify-center"
                    >
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

