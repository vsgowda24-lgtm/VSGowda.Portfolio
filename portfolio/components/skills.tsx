"use client";

import { Code2, Globe, Database, Wrench } from "lucide-react";

const groups = [
  {
    icon: Code2,
    title: "Programming Languages",
    skills: ["C", "C++", "Python", "Java"],
  },
  {
    icon: Globe,
    title: "Web Technologies",
    skills: ["HTML5", "CSS3", "SCSS", "React.js"],
  },
  {
    icon: Database,
    title: "Database",
    skills: ["SQL", "MySQL", "MySQL Workbench"],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    skills: ["Git", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-black px-6 py-24 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
          My Skills
        </p>

        <h2 className="mt-3 text-4xl font-bold md:text-5xl">
          Technologies I{" "}
          <span className="text-amber-400">work with.</span>
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-400">
          Programming languages, web technologies, databases and tools I use
          while building projects.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {groups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.title}
                className="rounded-3xl border border-white/10 bg-[#050505]/[0.03] p-7 transition duration-300 hover:border-amber-400/50 hover:bg-[#050505]/[0.06]"
              >
                <Icon size={32} className="text-amber-400" />

                <h3 className="mt-5 text-xl font-semibold text-white">
                  {group.title}
                </h3>

                <div className="mt-5 flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-[#050505]/5 px-4 py-2 text-sm text-gray-300 transition hover:border-amber-400/50 hover:text-amber-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

