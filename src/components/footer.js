
"use client";

import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#081629] text-white px-6 pt-10 pb-6 border-t border-[#29415e]">
      <div className="max-w-6xl mx-auto">

        {/* Footer Content */}
        <div className="text-center">

          <h2 className="text-2xl font-bold mb-2">
            Navya <span className="text-cyan-400">Meghana</span>
          </h2>

          <p className="text-gray-400 text-sm mb-7">
            Frontend & Full Stack Developer
          </p>

          {/* Social Links */}
          <div className="flex justify-center items-center gap-5 mb-8">

            <a
              href="https://github.com/projects-navya"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-[#142944] border border-[#29415e] text-gray-300 hover:bg-cyan-400 hover:text-[#0b1b34] hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <FaGithub className="text-xl" />
            </a>

            <a
              href="https://www.linkedin.com/in/padala-navya-meghana-a3986a144/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-[#142944] border border-[#29415e] text-gray-300 hover:bg-cyan-400 hover:text-[#0b1b34] hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <FaLinkedinIn className="text-xl" />
            </a>

            <a
              href="mailto:navyapadala1995@email.com"
              aria-label="Email"
              className="w-11 h-11 flex items-center justify-center rounded-full bg-[#142944] border border-[#29415e] text-gray-300 hover:bg-cyan-400 hover:text-[#0b1b34] hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <FaEnvelope className="text-xl" />
            </a>

          </div>

          {/* Divider */}
          <div className="border-t border-[#29415e] mb-5"></div>

          {/* Copyright */}
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Navya Meghana. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-xs mt-3 flex justify-center items-center gap-1">
            Designed & Developed with
            <FaHeart className="text-red-400" />
            by <span className="text-cyan-400 font-semibold">Navya</span>
          </p>

        </div>
      </div>
    </footer>
  );
}
