import ProjectSwap from "../../components/ProjectSwap";

export default function Projects() {
    return (
        <main className="min-h-screen pt-24 pb-12 px-6 flex flex-col items-center relative z-10">
            <div className="mb-12 text-center">
                <h1 className="text-4xl font-bold mb-4 fira-code text-cyan-400">
                    Featured Projects
                </h1>
                <p className="text-slate-400 max-w-lg mx-auto">
                    A collection of my academic and personal projects.
                </p>
            </div>

            <div className="w-full max-w-4xl mx-auto mt-8">
                <ProjectSwap />
            </div>
        </main>
    );
}
