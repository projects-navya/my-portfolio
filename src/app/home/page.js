
"use client";

import Image from "next/image";
import React from "react";
import About from "../about/page";
import ProjectsSection from "../projects/page";
import SkillsSection from "../skills/page";
import ContactSection from "../contact/page";

const BannerSection = () => {
  return (
    <>
      {/* HOME SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-[#0b1b34] text-white"
      >
        {/* Background Effects */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-6xl mx-auto min-h-[600px] flex flex-col-reverse md:flex-row items-center justify-between gap-12 px-6 py-20">

          {/* LEFT CONTENT */}
          <div className="flex-1 text-center md:text-left">

            <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4">
              Welcome to My Portfolio
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5">
              Hi, I'm
              <span className="block text-cyan-400 mt-2">
                Navya Meghana
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl font-semibold text-gray-200 mb-6">
              Full Stack Developer
            </h2>

            <p className="text-gray-300 text-base leading-8 max-w-xl mx-auto md:mx-0 mb-8">
              I develop modern, responsive, and user-friendly web applications.
              With hands-on freelance experience building three websites from
              scratch, I enjoy turning ideas into practical digital solutions
              and creating smooth user experiences.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

              <a
                href="#projects"
                className="px-7 py-3 rounded-lg bg-cyan-400 text-[#0b1b34] font-bold hover:bg-cyan-300 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-cyan-400/20"
              >
                View My Projects
              </a>

              <a
                href="/Navya_Meghana_P_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 rounded-lg border border-cyan-400 text-cyan-400 font-semibold hover:bg-cyan-400 hover:text-[#0b1b34] hover:-translate-y-1 transition-all duration-300"
              >
                Download Resume
              </a>

              <a
                href="#contact"
                className="px-7 py-3 rounded-lg border border-[#29415e] text-white font-semibold hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300"
              >
                Contact Me
              </a>

            </div>

            {/* EXPERIENCE HIGHLIGHT */}
            <div className="flex flex-wrap justify-center md:justify-start gap-8 mt-10 pt-7 border-t border-[#29415e]">

              <div>
                <h3 className="text-2xl font-bold text-cyan-400">3+</h3>
                <p className="text-sm text-gray-400">Websites Developed</p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-cyan-400">Full Stack</h3>
                <p className="text-sm text-gray-400">Development Experience</p>
              </div>

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1 flex justify-center md:justify-end">
            <div className="relative w-[250px] sm:w-[320px] md:w-[350px] lg:w-[400px] aspect-square">

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-3xl"></div>

              {/* Image Border */}
              <div className="absolute inset-3 rounded-full border-2 border-cyan-400/50"></div>

              <Image
                src="/myphoto.jpeg"
                alt="Navya Meghana - Full Stack Developer"
                fill
                priority
                sizes="(max-width: 768px) 250px, 400px"
                className="object-cover object-top rounded-full border-4 border-[#29415e] shadow-2xl"
              />

            </div>
          </div>

        </div>
      </section>

      {/* OTHER SECTIONS */}
      <About />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
};

export default BannerSection;
