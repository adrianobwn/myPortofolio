"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import GridScan from "./GridScan";
import Spotlight from "./Spotlight";

export default function BackgroundManager() {
    const pathname = usePathname();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (pathname === "/") {
        return <GridScan />;
    }

    return <Spotlight />;
}
