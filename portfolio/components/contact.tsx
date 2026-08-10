"use client";

import { Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-black px-6 py-24 text-white md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-5xl text-center">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
          Contact
        </p>

        <h2 className="mt-3 text-4xl font-bold md:text-5xl">
          Let&apos;s <span className="text-amber-400">connect.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
          Interested in collaborating, discussing a project or connecting
          professionally? Feel free to reach out.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <a
            href="mailto:vsgowda24@gmail.com"
            className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-gray-300 transition hover:border-amber-400 hover:text-amber-400"
          >
            <Mail size={18} />
            vsgowda24@gmail.com
          </a>

          <a
            href="tel:9663443519"
            className="flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-gray-300 transition hover:border-amber-400 hover:text-amber-400"
          >
            <Phone size={18} />
            9663443519
          </a>

        </div>
      </div>
    </section>
  );
}



