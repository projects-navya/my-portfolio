
"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#081629]/95 backdrop-blur-md border-b border-[#29415e] shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* LOGO */}
        <a href="#home" className="text-xl sm:text-2xl font-bold text-white">
          Navya <span className="text-cyan-400">Meghana</span>
        </a>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-cyan-400 transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* RESUME BUTTON */}
        <div className="hidden md:block">
          <a
            href="/Navya_Meghana_P_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg bg-cyan-400 text-[#0b1b34] font-bold hover:bg-cyan-300 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-cyan-400/20"
          >
            View Resume
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-cyan-400 p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-[#081629] border-t border-[#29415e] px-6 py-5">
          <div className="flex flex-col gap-5 text-gray-300 font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:text-cyan-400 transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}

            <a
              href="/Navya_Meghana_P_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="text-center px-5 py-3 rounded-lg bg-cyan-400 text-[#0b1b34] font-bold hover:bg-cyan-300 transition duration-300"
            >
              View Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
