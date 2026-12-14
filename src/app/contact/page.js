
"use client";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#0b1b34] text-white py-12 sm:py-14 lg:py-16"
    >
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm font-semibold mb-3">
            Get In Touch
          </p>

          <h2 className="text-3xl md:text-5xl font-bold mb-5">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Looking for a dedicated developer for your team?
            Feel free to contact me for job opportunities,
            collaborations or professional discussions.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">

          {/* Email */}
          <div className="group bg-[#142944] border border-[#29415e] rounded-2xl p-6 sm:p-7 text-center shadow-lg hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 mx-auto rounded-xl bg-cyan-400/10 flex items-center justify-center mb-5 group-hover:bg-cyan-400 transition-all duration-300">
              <FaEnvelope className="text-cyan-400 text-2xl group-hover:text-[#0b1b34]" />
            </div>

            <h3 className="text-lg font-bold mb-2">
              Email Address
            </h3>

            <a
              href="mailto:navyapadala1995@email.com"
              className="text-gray-400 text-sm hover:text-cyan-400 transition break-all"
            >
              navyapadala1995@email.com
            </a>
          </div>

          {/* Phone */}
          <div className="group bg-[#142944] border border-[#29415e] rounded-2xl p-6 sm:p-7 text-center shadow-lg hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 mx-auto rounded-xl bg-cyan-400/10 flex items-center justify-center mb-5 group-hover:bg-cyan-400 transition-all duration-300">
              <FaPhoneAlt className="text-cyan-400 text-2xl group-hover:text-[#0b1b34]" />
            </div>

            <h3 className="text-lg font-bold mb-2">
              Phone Number
            </h3>

            <a
              href="tel:9951689252"
              className="text-gray-400 text-sm hover:text-cyan-400 transition"
            >
              9951689252
            </a>
          </div>

          {/* Location */}
          <div className="group bg-[#142944] border border-[#29415e] rounded-2xl p-6 sm:p-7 text-center shadow-lg hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 sm:col-span-2 lg:col-span-1">
            <div className="w-14 h-14 mx-auto rounded-xl bg-cyan-400/10 flex items-center justify-center mb-5 group-hover:bg-cyan-400 transition-all duration-300">
              <FaMapMarkerAlt className="text-cyan-400 text-2xl group-hover:text-[#0b1b34]" />
            </div>

            <h3 className="text-lg font-bold mb-2">
              Location
            </h3>

            <p className="text-gray-400 text-sm">
              Telangana, Hyderabad, India
            </p>
          </div>

        </div>

        {/* Contact Form */}
        <div className="w-full max-w-3xl mx-auto bg-[#142944] border border-[#29415e] rounded-2xl p-5 sm:p-7 md:p-10 shadow-xl">

          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">
              Let&apos;s Work <span className="text-cyan-400">Together</span>
            </h3>

            <p className="text-gray-400 text-sm leading-6">
              Have a job opportunity or project in mind? Send me a message.
            </p>
          </div>

          {/* FormSubmit Email Form */}
          <form
            action="https://formsubmit.co/navyapadala1995@gmail.com"
            method="POST"
            className="space-y-5"
          >

            {/* Email Subject */}
            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Contact Message"
            />

            {/* Spam Protection */}
            <input
              type="hidden"
              name="_captcha"
              value="true"
            />

            {/* Email Format */}
            <input
              type="hidden"
              name="_template"
              value="table"
            />

            {/* Name */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Your Name
              </label>

              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                className="w-full bg-[#0b1b34] border border-[#36516e] rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Your Email
              </label>

              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className="w-full bg-[#0b1b34] border border-[#36516e] rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Your Message
              </label>

              <textarea
                name="message"
                rows="5"
                required
                placeholder="Write your message here..."
                className="w-full bg-[#0b1b34] border border-[#36516e] rounded-xl px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="text-center pt-2">
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center justify-center gap-3 bg-cyan-500 text-[#0b1b34] font-bold px-8 py-3 rounded-xl hover:bg-cyan-400 hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/20"
              >
                Send Message
                <FaPaperPlane />
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}
