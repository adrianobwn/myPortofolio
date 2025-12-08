"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [hovered, setHovered] = useState(null);

    const navItems = [
        { name: "Home", href: "/" },
        { name: "About", href: "#about" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <Link href="/" className="text-xl font-bold text-cyan-400 fira-code">
                    &lt;Adriano /&gt;
                </Link>

                <ul className="flex space-x-8">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <Link
                                href={item.href}
                                className="fira-code text-sm font-medium transition-colors hover:text-cyan-400"
                                onMouseEnter={() => setHovered(item.name)}
                                onMouseLeave={() => setHovered(null)}
                            >
                                <span className="opacity-50 mr-1">
                                    {hovered === item.name ? ">" : " "}
                                </span>
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
