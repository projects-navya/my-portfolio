
import React from "react";

const About = () => {
  return (
  <section id="about" className="bg-[#0b1b34] text-white py-12 sm:py-14 lg:py-16">
  <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        <div className="text-center mb-12">
          {/* <p className="text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-2">
            Get to Know Me
          </p> */}
          <h2 className="text-3xl md:text-4xl font-bold">
            About <span className="text-cyan-400">Me</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="bg-[#142944] border border-[#29415e] rounded-2xl p-7 md:p-8 shadow-lg">
          <h3 className="text-2xl font-bold mb-5">
            Full Stack <span className="text-cyan-400">Developer</span>
          </h3>

          <p className="text-gray-300 leading-8 mb-5">
            I am a Full Stack Developer with hands-on freelance experience
            in designing, developing, and deploying websites from scratch.
            I have successfully worked on three real-world websites based
            on different business requirements.
          </p>

          <p className="text-gray-300 leading-8 mb-5">
            My project experience includes a business consulting website,
            a matrimony platform, and an author website. I have worked on
            responsive website design, user registration, authentication,
            email OTP verification, admin dashboards, API integration,
            database management, and deployment.
          </p>

          <p className="text-gray-300 leading-8 mb-5">
            I enjoy building clean, user-friendly websites and developing
            practical solutions that meet client requirements. I am always
            interested in learning new technologies and improving my
            development skills.
          </p>

          <div className="border-t border-[#29415e] my-7"></div>

          <h3 className="text-xl font-bold mb-3">
            Career <span className="text-cyan-400">Objective</span>
          </h3>

          <p className="text-gray-300 leading-8">
            I am currently looking for opportunities as a React.js Developer,
            Frontend Developer, or Full Stack Developer where I can apply
            my practical project experience, contribute to a development
            team, and grow professionally.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7">
          {[
            { number: "3+", label: "Websites Developed" },
            { number: "2025–2026", label: "Freelance Experience" },
            { number: "3", label: "Real-World Projects" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-[#142944] border border-[#29415e] rounded-xl p-5 text-center hover:border-cyan-400 transition duration-300"
            >
              <h4 className="text-2xl font-bold text-cyan-400 mb-2">
                {item.number}
              </h4>
              <p className="text-gray-400 text-sm">{item.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;













// import React from "react";

// const About = () => {
//   return (
//     <section id="about" className="py-16 px-6 bg-gray-100">
//       <div className="max-w-5xl mx-auto text-center">

//         <h2 className="text-3xl font-bold mb-6">About Me</h2>

//         <p className="text-gray-700 leading-relaxed mb-4">
//           I am a passionate Full Stack Developer with experience in building
//           modern, responsive, and interactive web applications using  
//           <span className="font-bold text-lg text-amber-700 "> React.js, Next.js, Tailwind CSS and Node.js.</span> I specialize in creating clean,
//           user-friendly interfaces and scalable backend systems.
//         </p>

//         <p className="text-gray-700 leading-relaxed mb-4">
//           I have strong knowledge of HTML, CSS, Bootstrap, JavaScript, and
//           React.js,Next.js along with state management using Redux. On the backend,
//           I work with Node.js and Express.js to build APIs with
//           authentication and authorization, integrating <span className="font-bold text-lg text-amber-700 "> MongoDB and PostgreSQL databases.
//         </span></p>

//         <p className="text-gray-900 leading-relaxed mb-4">
//           I am currently <span className="text-lg font-bold">  working as a freelance developer, </span> delivering websites
//            based on client requirements.I have worked on multiple projects involving responsive design,
//           API development, and real-world application features. 
//         </p>

//         <p className="font-bold leading-relaxed text-md  text-lime-500">
//           Currently, I am looking for opportunities as a  MERN Stack Developer, React.js Developer,
//           Front-End Developer, and Full Stack Developer where I can contribute
//           my skills and continue to grow as a developer.
//         </p>

//       </div>
//     </section>
//   );
// };

// export default About;