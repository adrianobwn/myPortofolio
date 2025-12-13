"use client";

export default function ContactSection() {
    return (
        <section id="contact" className="min-h-screen py-16 sm:py-24 px-4 sm:px-6 text-slate-300 relative z-10 flex flex-col items-center justify-center text-center">
            <h1 className="text-3xl sm:text-4xl font-bold mb-6 fira-code text-white">
                Contact Me
            </h1>
            <p className="text-slate-400 mb-8 max-w-md">
                Feel free to reach out for collaborations or just a friendly hello.
            </p>

            <a
                href="mailto:adrianobawan01@gmail.com"
                className="px-8 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-lg fira-code transition-all"
            >
                Send Email
            </a>
        </section>
    );
}
