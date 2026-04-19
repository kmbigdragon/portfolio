"use client";

import { useState } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

const actions = [
  {
    label: "Hire me",
    message: "Hi Minh, I'm interested in hiring you for a project.",
  },
  {
    label: "Collaboration",
    message: "Hi Minh, I'd love to collaborate with you.",
  },
  {
    label: "Ask something",
    message: "Hi Minh, I have a question about your work.",
  },
  {
    label: "Startup idea",
    message: "Hi Minh, I want to discuss a startup idea.",
  },
];

const Contact = () => {
  const [message, setMessage] = useState("");

  return (
    <div
      className="flex flex-col py-24 gap-8 font-[kode_mono] max-w-269.5 items-center"
      id="contact"
    >
      <h2 className="pt-12 text-4xl font-bold text-shimmer text-center">
        CONTACT ME
      </h2>

      <section className="w-full px-4 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
          {/* LEFT - INFO */}
          <div className="flex flex-col gap-6 p-6 bg-[rgba(10,20,50,0.6)] border border-[#2a6fd4]/30 rounded-xl backdrop-blur-md">
            <h2 className="text-2xl font-bold bg-linear-to-r from-[#6FD3FF] to-[#c8a84b] bg-clip-text text-transparent">
              Information
            </h2>

            <div className="flex flex-col gap-4 text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-[#6FD3FF]" />
                <a
                  href="mailto:kuanmin.bigdragon.56@gmail.com"
                  className="hover:text-sky-300 transition"
                >
                  kuanmin.bigdragon.56@gmail.com (For work)
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FaGithub className="text-[#6FD3FF]" />
                <a
                  href="https://github.com/kmbigdragon"
                  target="_blank"
                  className="hover:text-sky-300 transition"
                >
                  github.com/kmbigdragon
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FaLinkedin className="text-[#6FD3FF]" />
                <a
                  href="https://www.linkedin.com/in/kuanminbigdragon/"
                  target="_blank"
                  className="hover:text-sky-300 transition"
                >
                  linkedin.com/in/kuanminbigdragon
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-[#6FD3FF]" />
                <span>Thanh Tri Ward, Hanoi Capital City, Vietnam</span>
              </div>
            </div>

            {/* MAP */}
            <div className="w-full h-52 rounded-lg overflow-hidden border border-[#2a6fd4]/30">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d3397.286330402283!2d105.84667481094375!3d20.946800143243482!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1svi!2s!4v1776624753000!5m2!1svi!2s"
                width="600"
                height="450"
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* RIGHT - SMART CONTACT */}
          <div className="flex flex-col gap-6 p-6 bg-[rgba(10,20,50,0.6)] border border-[#2a6fd4]/30 rounded-xl backdrop-blur-md">
            <h2 className="text-2xl font-bold bg-linear-to-r from-[#6FD3FF] to-[#c8a84b] bg-clip-text text-transparent">
              Quick Message
            </h2>

            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap gap-3">
              {actions.map((a, i) => (
                <button
                  key={i}
                  onClick={() => setMessage(a.message)}
                  className="px-4 py-2 text-sm rounded-full border border-[#2a6fd4]/40 text-[#6FD3FF] transition hover:text-[#c8a84b] hover:border-[#c8a84b] hover:shadow-[0_0_12px_rgba(200,168,75,0.6)] hover:cursor-pointer"
                >
                  {a.label}
                </button>
              ))}
            </div>

            {/* MESSAGE */}
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your message..."
              rows={5}
              className="px-4 py-3 rounded-md bg-[rgba(10,20,50,0.7)] border border-[#2a6fd4]/30 text-white outline-none focus:border-[#c8a84b] transition resize-none"
            />

            {/* SEND */}
            <a
              href={`mailto:kuanmin.bigdragon.56@gmail.com?subject=Contact&body=${encodeURIComponent(message)}`}
              className="mt-2 flex items-center justify-center gap-2 px-6 py-2 rounded-full border border-[#2a6fd4]/50 text-[#6FD3FF] transition-all duration-300 hover:text-[#c8a84b] hover:border-[#c8a84b] hover:shadow-[0_0_18px_rgba(200,168,75,0.8)] hover:scale-105 active:scale-95"
            >
              <FaPaperPlane />
              Send Message
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
