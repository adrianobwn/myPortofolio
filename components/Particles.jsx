"use client";

import React, { useRef, useEffect } from "react";

export default function Particles({
    particleColors = ["#ffffff"],
    particleCount = 50,
    particleSpread = 10,
    speed = 0.1,
    particleBaseSize = 100,
    moveParticlesOnHover = false,
    alphaParticles = false,
    disableRotation = false,
    pixelRatio = 1, // Optimization: Default to 1
    count = 50, // Optimization: Default to 50
}) {
    const canvasRef = useRef(null);

    // Use the optimized props if provided, otherwise fallback
    const finalCount = count || particleCount;
    const finalPixelRatio = pixelRatio || window.devicePixelRatio || 1;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        let animationFrameId;
        let particles = [];

        const resizeCanvas = () => {
            canvas.width = window.innerWidth * finalPixelRatio;
            canvas.height = window.innerHeight * finalPixelRatio;
            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;
            ctx.scale(finalPixelRatio, finalPixelRatio);
        };

        const createParticles = () => {
            particles = [];
            for (let i = 0; i < finalCount; i++) {
                particles.push({
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight,
                    size: Math.random() * (particleBaseSize / 100) + 0.5,
                    speedX: (Math.random() - 0.5) * speed,
                    speedY: (Math.random() - 0.5) * speed,
                    color: particleColors[Math.floor(Math.random() * particleColors.length)],
                });
            }
        };

        const drawParticles = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((particle) => {
                ctx.fillStyle = particle.color;
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fill();

                // Update position
                particle.x += particle.speedX;
                particle.y += particle.speedY;

                // Wrap around screen
                if (particle.x < 0) particle.x = window.innerWidth;
                if (particle.x > window.innerWidth) particle.x = 0;
                if (particle.y < 0) particle.y = window.innerHeight;
                if (particle.y > window.innerHeight) particle.y = 0;
            });

            animationFrameId = requestAnimationFrame(drawParticles);
        };

        resizeCanvas();
        createParticles();
        drawParticles();

        window.addEventListener("resize", resizeCanvas);

        return () => {
            window.removeEventListener("resize", resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [finalCount, finalPixelRatio, particleColors, particleBaseSize, speed]);

    return (
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10"
        />
    );
}
