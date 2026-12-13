
"use client";

import {
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaCheckCircle,
} from "react-icons/fa";

export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Frontend Development",
      subtitle: "Building responsive and interactive user interfaces",
      icon: <FaLaptopCode />,
      color: "text-cyan-400",
      skills: [
        "HTML",
        "CSS",
        "Bootstrap",
        "JavaScript",
        "Tailwind CSS",
        "React JS",
        "Redux",
        "Next JS",
      ],
    },
    {
      title: "Backend Development",
      subtitle: "Developing server-side applications and APIs",
      icon: <FaServer />,
      color: "text-green-400",
      skills: ["Node JS", "Express JS"],
    },
    {
      title: "Database Management",
      subtitle: "Managing and storing application data",
      icon: <FaDatabase />,
      color: "text-purple-400",
      skills: ["MongoDB", "PostgreSQL"],
    },
  ];

  return (
  <section id="skills" className="bg-[#0b1b34] text-white py-12 sm:py-14 lg:py-16">
  <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm font-semibold mb-3">
            What I Work With
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mb-5">
            Skills & <span className="text-cyan-400">Technologies</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            My technical skills and technologies used to build modern,
            responsive and scalable web applications.
          </p>
        </div>

        {/* Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="group bg-[#142944] border border-[#29415e] rounded-2xl p-7 shadow-lg hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
            >
              <div className={`text-4xl ${category.color} mb-5 group-hover:scale-110 transition-transform duration-300`}>
                {category.icon}
              </div>

              <h3 className="text-xl font-bold mb-2">
                {category.title}
              </h3>

              <p className="text-gray-400 text-sm mb-6 min-h-[40px]">
                {category.subtitle}
              </p>

              <div className="h-[2px] bg-gradient-to-r from-cyan-400/70 to-transparent mb-6" />

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-2 bg-[#1e3857] border border-[#36516e] px-3 py-2 rounded-lg text-sm text-gray-200 font-medium hover:bg-cyan-500 hover:text-[#0b1b34] hover:border-cyan-400 transition-all duration-200"
                  >
                    <FaCheckCircle className="text-cyan-400 text-xs" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
