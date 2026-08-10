"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="bg-zinc-950 px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-amber-400">
            About Me
          </p>

          <h2 className="mt-3 text-4xl font-bold text-white md:text-5xl">
            Building ideas into
            <span className="text-amber-400"> reality.</span>
          </h2>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-lg leading-8 text-gray-300">
                I am a Computer Science Engineering student passionate about
                software development, full-stack web technologies and
                machine learning.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                I enjoy creating practical projects that solve real-world
                problems and continuously improving my technical skills
                through projects, hackathons and hands-on learning.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#050505]/[0.03] p-8">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-3xl font-bold text-amber-400">CSE</p>
                  <p className="mt-2 text-sm text-gray-400">
                    Computer Science
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-amber-400">2028</p>
                  <p className="mt-2 text-sm text-gray-400">
                    Expected Graduation
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-amber-400">Java</p>
                  <p className="mt-2 text-sm text-gray-400">
                    Programming
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-bold text-amber-400">ML</p>
                  <p className="mt-2 text-sm text-gray-400">
                    Machine Learning
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

