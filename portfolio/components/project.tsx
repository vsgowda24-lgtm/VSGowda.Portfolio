"use client";

import { Cpu, ExternalLink } from "lucide-react";

const project = {
  title: "Smart Waste Segregation System",
  description:
    "An individually designed hardware and AI/ML-based solution for real-time waste classification and smart waste segregation.",
  technologies: [
    "AI/ML",
    "Python",
    "Hardware",
    "Real-Time Classification",
  ],
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#030303] px-6 py-28 text-white md:px-12 lg:px-20"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_25%,rgba(245,158,11,0.14),transparent_30%),radial-gradient(circle_at_85%_75%,rgba(245,158,11,0.10),transparent_30%)]" />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="relative mx-auto max-w-6xl">

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Featured Project
          </p>

          <h2 className="mt-3 text-4xl font-bold md:text-5xl">
            My <span className="text-amber-400">Project</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-400">
            A project focused on applying technology and artificial
            intelligence to solve a real-world environmental problem.
          </p>
        </div>

        <div className="group relative mt-14">

          <div className="absolute -inset-1 rounded-[2rem] bg-amber-400/20 opacity-0 blur-xl transition duration-500 group-hover:opacity-100" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#050505]/[0.035] backdrop-blur-xl transition duration-500 group-hover:border-amber-400/30">

            <div className="grid md:grid-cols-3">

              <div className="flex min-h-[320px] items-center justify-center bg-gradient-to-br from-amber-400/[0.12] via-transparent to-orange-500/[0.05] md:col-span-1">

                <div className="relative">
                  <div className="absolute inset-0 rounded-3xl bg-amber-400/20 blur-3xl" />

                  <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl border border-amber-400/30 bg-amber-400/10 transition duration-500 group-hover:scale-105">
                    <Cpu
                      size={72}
                      strokeWidth={1.5}
                      className="text-amber-400"
                    />
                  </div>
                </div>

              </div>

              <div className="p-8 md:col-span-2 md:p-12">

                <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
                  AI + Hardware
                </p>

                <h3 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                  {project.title}
                </h3>

                <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm text-gray-300 transition hover:border-amber-400/40 hover:text-amber-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-9 flex flex-wrap gap-4">

                  <a
                    href="#"
                    className="flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-black transition hover:bg-amber-300"
                  >
                    <ExternalLink size={18} />
                    View Project
                  </a>

                  <a
                    href="#"
                    className="rounded-full border border-white/10 px-6 py-3 font-semibold text-gray-300 transition hover:border-amber-400 hover:text-amber-400"
                  >
                    GitHub
                  </a>

                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

