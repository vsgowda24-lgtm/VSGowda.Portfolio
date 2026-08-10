"use client";

import { Award, Trophy, Code2, Rocket, Users } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "2nd Prize — Anveshana 2025",
    subtitle: "Science Forum | Dr. ACS College of Engineering",
    description:
      "Won 2nd Prize at Anveshana 2025 for Smart Waste Segregation System, an individually designed hardware and AI/ML solution for real-time waste classification.",
    highlight: "2nd Prize",
  },
  {
    icon: Code2,
    title: "Code Neuro Hackathon 2.0",
    subtitle: "Dr. ACS College of Engineering",
    description:
      "Participated in Code Neuro Hackathon 2.0 and gained hands-on experience in developing technology solutions within a competitive hackathon environment.",
    highlight: "Hackathon",
  },
  {
    icon: Award,
    title: "AIVORA's AI-sthetica",
    subtitle: "National Level | SJB Institute of Technology",
    description:
      "Participated in the national-level AIVORA's AI-sthetica event and explored AI-focused problem solving and innovation.",
    highlight: "National Level",
  },
  {
    icon: Rocket,
    title: "Space Tech for Solving Solid Waste Management",
    subtitle: "Yuvapatha Jayanagar",
    description:
      "Participated in a technology-focused event exploring space technology approaches for solving solid waste management challenges.",
    highlight: "Innovation",
  },
  {
    icon: Users,
    title: "CSE Department Activities",
    subtitle: "Department of Computer Science & Engineering",
    description:
      "Contributed to coordinating department events and activities as part of the CSE department.",
    highlight: "Leadership",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="min-h-screen bg-[#080808] px-6 py-24 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
          Achievements
        </p>

        <h2 className="mt-3 text-4xl font-bold md:text-5xl">
          Achievements &{" "}
          <span className="text-amber-400">Hackathons</span>
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-400">
          Milestones, competitions and activities that have helped me grow
          through practical experience and continuous learning.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 ${
                  index === 0
                    ? "border-amber-400/40 bg-amber-400/[0.06] md:col-span-2"
                    : "border-white/10 bg-[#050505]/[0.03] hover:border-amber-400/40"
                }`}
              >
                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10">
                    <Icon size={28} className="text-amber-400" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col justify-between gap-3 md:flex-row">
                      <div>
                        <h3 className="text-xl font-bold text-white md:text-2xl">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm text-amber-400">
                          {item.subtitle}
                        </p>
                      </div>

                      <span className="h-fit w-fit rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-400">
                        {item.highlight}
                      </span>
                    </div>

                    <p className="mt-4 leading-7 text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

