
import Image from "next/image";
import { projects } from "./projectsData";

export default function ProjectsSection() {
  return (
    <section id="projects" className="bg-[#0b1b34] text-white py-12 sm:py-14 lg:py-16">
  <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* HEADING */}
        <div className="text-center mb-14">
          <p className="text-cyan-400 font-semibold uppercase tracking-widest text-sm mb-3">
            My Recent Work
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <div className="w-20 h-1 bg-cyan-400 mx-auto rounded-full mb-5"></div>

          <p className="text-gray-400 max-w-2xl mx-auto leading-7">
            Here are some of the websites I have designed and developed
            based on real-world requirements and client needs.
          </p>
        </div>

        {/* PROJECT CARDS */}
        <div className="grid sm:grid-cols-2 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="group bg-[#142944] border border-[#29415e] rounded-2xl  hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 shadow-lg"
            >

              {/* PROJECT IMAGE */}
              <div className="relative w-full h-56 sm:h-64  bg-[#081629]">
                <Image
                  src={project.image}
                  alt={`${project.title} website screenshot`}
                  fill
                  sizes="(max-width: 540px) 80vw, 40vw"
                  className="object-center  group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b34]/30 to-transparent"></div>
              </div>

              {/* PROJECT DETAILS */}
              <div className="p-6">

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm leading-7 mb-5">
                  {project.desc}
                </p>

                {/* TECHNOLOGIES */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.split(",").map((item) => (
                    <span
                      key={item}
                      className="text-xs px-3 py-1.5 rounded-full bg-[#0b1b34] border border-[#29415e] text-cyan-400"
                    >
                      {item.trim()}
                    </span>
                  ))}
                </div>

                {/* BUTTONS */}
                <div className="flex flex-wrap gap-3">

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-cyan-400 text-[#0b1b34] font-semibold px-4 py-2.5 rounded-lg hover:bg-cyan-300 transition"
                  >
                    Visit Website ↗
                  </a>

                  {/* {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center border border-cyan-400 text-cyan-400 font-semibold px-4 py-2.5 rounded-lg hover:bg-cyan-400 hover:text-[#0b1b34] transition"
                    >
                      GitHub ↗
                    </a>
                  )} */}

                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
