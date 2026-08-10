"use client";

import { GraduationCap, School, BookOpen } from "lucide-react";

const education = [
  {
    icon: GraduationCap,
    level: "Bachelor of Engineering",
    title: "Computer Science and Engineering",
    institution: "Dr. A.C.S. College of Engineering",
    period: "2024 - 2028",
    score: "8.1 SGPA",
    description:
      "Currently pursuing Bachelor of Engineering in Computer Science and Engineering, with an interest in software development, web technologies and machine learning.",
  },
  {
    icon: BookOpen,
    level: "Pre-University",
    title: "1st & 2nd PUC",
    institution: "Swagarani PU College",
    period: "Completed",
    score: "85%",
    description:
      "Completed Pre-University education with a strong academic foundation for higher studies in engineering.",
  },
  {
    icon: School,
    level: "School Education",
    title: "SSLC / 10th Standard",
    institution: "Auden Institution",
    period: "Completed",
    score: "75%",
    description:
      "Completed secondary school education and developed a strong foundation for higher education.",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-[#080808] px-6 py-24 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-400">
          Education
        </p>

        <h2 className="mt-3 text-4xl font-bold md:text-5xl">
          My <span className="text-amber-400">Education</span>
        </h2>

        <div className="mt-12 space-y-6">
          {education.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.level}
                className="rounded-3xl border border-white/10 bg-[#050505]/[0.03] p-8 transition duration-300 hover:border-amber-400/50 hover:bg-[#050505]/[0.05] md:p-10"
              >
                <div className="flex flex-col gap-6 md:flex-row">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/10">
                    <Icon size={32} className="text-amber-400" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-col justify-between gap-4 md:flex-row">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
                          {item.level}
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-white">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-lg text-gray-300">
                          {item.institution}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <span className="h-fit rounded-full border border-white/10 bg-[#050505]/5 px-4 py-2 text-sm text-gray-400">
                          {item.period}
                        </span>

                        <span className="h-fit rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-semibold text-amber-400">
                          {item.score}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 max-w-3xl leading-8 text-gray-400">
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

