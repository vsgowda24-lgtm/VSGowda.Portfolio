"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#050505] text-white"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[5%] top-[15%] h-72 w-72 rounded-full bg-amber-400/5 blur-[120px]" />
        <div className="absolute right-[10%] top-[20%] h-96 w-96 rounded-full bg-amber-500/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-14 px-6 pb-16 pt-28 lg:grid-cols-2 lg:px-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/5 px-5 py-2 text-sm font-medium text-amber-300">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Computer Science Engineering Student
          </div>

          <p className="mt-10 text-2xl font-semibold text-gray-200">
            Hi, I'm
          </p>

          <h1 className="mt-2 text-6xl font-black tracking-tight sm:text-7xl lg:text-8xl">
            <span className="bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
              V S GOWDA
            </span>
          </h1>

          <h2 className="mt-6 max-w-2xl text-2xl font-bold leading-tight text-white sm:text-3xl">
            Aspiring Developer
            <span className="mx-2 text-amber-400">|</span>
            Problem Solver
            <span className="mx-2 text-amber-400">|</span>
            Tech Enthusiast
          </h2>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            A passionate Computer Science Engineering student who loves
            building innovative solutions, learning new technologies and
            solving real-world problems through software.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-4 font-bold text-black transition hover:bg-amber-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.25)]"
            >
              View My Work
              <ArrowRight
                size={19}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="mailto:vsgowda24@gmail.com"
              className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 font-bold text-white transition hover:border-amber-400 hover:text-amber-400"
            >
              <Mail size={19} />
              Contact Me
            </a>
          </div>

          {/* Contact */}
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 text-sm text-gray-400">
            <a
              href="mailto:vsgowda24@gmail.com"
              className="flex items-center gap-2 transition hover:text-amber-400"
            >
              <Mail size={18} className="text-amber-400" />
              vsgowda24@gmail.com
            </a>

            <a
              href="tel:9663443519"
              className="flex items-center gap-2 transition hover:text-amber-400"
            >
              <Phone size={18} className="text-amber-400" />
              9663443519
            </a>

            <span className="flex items-center gap-2">
              <MapPin size={18} className="text-amber-400" />
              Bengaluru, India
            </span>
          </div>

          {/* Social links */}
          <div className="mt-7 flex gap-3">

            <a
              href="https://github.com/vsgowda24-lgtm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 font-bold text-gray-300 transition hover:border-amber-400 hover:text-amber-400"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/vilas-sagara-gowda-172664332"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 font-bold text-gray-300 transition hover:border-amber-400 hover:text-amber-400"
            >
              LinkedIn
            </a>

            <a
              href="mailto:vsgowda24@gmail.com"
              aria-label="Email"
              className="flex h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 font-bold text-gray-300 transition hover:border-amber-400 hover:text-amber-400"
            >
              Email
            </a>

          </div>
        </motion.div>

        {/* PHOTO */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="absolute inset-10 rounded-[3rem] bg-amber-400/10 blur-3xl" />

          <div className="relative w-full max-w-[520px]">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-amber-400/60 bg-[#0b0b0b] p-1 shadow-[0_0_60px_rgba(251,191,36,0.08)]">

              <div className="relative h-[560px] overflow-hidden rounded-[2.2rem] sm:h-[650px]">
                <Image
                  src="/image/profile.jpeg"
                  alt="V S Gowda"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 90vw, 520px"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

            </div>

            {/* CGPA */}
            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/15 bg-[#0d0d0d] px-6 py-4 shadow-2xl">
              <p className="text-lg font-bold text-white">
                3rd Year CSE
              </p>

              <p className="mt-1 text-sm text-gray-400">
                CGPA:
                <span className="ml-1 font-bold text-amber-400">
                  8.1
                </span>
              </p>
            </div>

            {/* Graduation */}
            <div className="absolute -right-4 top-12 hidden rounded-2xl border border-amber-400/20 bg-[#0d0d0d]/95 px-5 py-4 shadow-2xl sm:block">
              <p className="text-2xl font-black text-amber-400">
                2028
              </p>

              <p className="text-xs text-gray-500">
                Expected Graduation
              </p>
            </div>

          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-500 transition hover:text-amber-400"
        aria-label="Scroll to About"
      >
        <ArrowDown size={24} />
      </motion.a>

    </section>
  );
}
