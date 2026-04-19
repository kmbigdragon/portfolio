"use client";

import { useRef } from "react";
import { FiExternalLink } from "react-icons/fi";
import Adsense from "../Adsense";

type Project = {
  title: string;
  time: string;
  desc: string;
  link: string;
  image: string;
};

const projects: Project[] = [
  {
    title: "HUS Startup & Tech Club Website",
    time: "September 2024 - Present",
    desc: "Fullstack platform with authentication and real-time management features.",
    link: "https://hussat.com",
    image: "/projects/hussat.png",
  },
  {
    title: "MIM Admission Website",
    time: "March 2025 - June 2025",
    desc: "Responsive UI with chatbot for student admissions.",
    link: "https://tuyensinh.mim.edu.vn/",
    image: "/projects/tsmim.png",
  },
  {
    title: "DataFlow 2026 Website",
    time: "December 2025 - January 2026",
    desc: "High-performance bilingual SSR landing page for DataFlow Competition.",
    link: "https://dataflow.hamictoantin.com/",
    image: "/projects/dataflow.png",
  },
  {
    title: "HUSSAT Check-in System",
    time: "February 2026 - Present",
    desc: "QR-based real-time check-in system for large events.",
    link: "https://checkin.hussat.com/",
    image: "/projects/checkin.png",
  },
];

const ProjectCard = ({
  project,
  reverse,
}: {
  project: Project;
  reverse?: boolean;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const baseTransform = reverse
    ? "rotateX(12deg) rotateY(-18deg)"
    : "rotateX(12deg) rotateY(18deg)";

  const handleMove = (e: React.MouseEvent) => {
    const card = ref.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = 12 - (y / rect.height - 0.5) * 12;
    const rotateY = (reverse ? 18 : -18) + (x / rect.width - 0.5) * 12;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const reset = () => {
    if (ref.current) {
      ref.current.style.transform = baseTransform;
    }
  };

  return (
    <div
      className={`flex flex-col lg:flex-row ${
        reverse ? "lg:flex-row-reverse" : ""
      } items-center gap-10`}
    >
      {/* IMAGE */}
      <div style={{ perspective: "1200px" }}>
        <div
          ref={ref}
          onMouseMove={handleMove}
          onMouseLeave={reset}
          className="max-lg:hidden hover:scale-110 w-96 aspect-video rounded-xl overflow-hidden bg-[rgba(10,20,50,0.7)] border border-[#2a6fd4]/40 transition-transform duration-300 will-change-transform"
          style={{
            transformStyle: "preserve-3d",
            transform: baseTransform,
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div
          className="lg:hidden w-80 aspect-video rounded-xl overflow-hidden bg-[rgba(10,20,50,0.7)] border border-[#2a6fd4]/40 transition-transform duration-300 will-change-transform"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="max-w-md text-center md:text-left">
        <h1 className="text-xl font-semibold text-[#6FD3FF]">
          {project.title}
        </h1>

        <h2 className="text-sm text-gray-400 mb-2">{project.time}</h2>

        <p className="text-gray-300 text-sm mb-4">{project.desc}</p>

        <a
          href={project.link}
          target="_blank"
          className="inline-flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-full bg-[rgba(10,20,50,0.7)] border border-[#2a6fd4]/50 text-[#6FD3FF] backdrop-blur-md transition-all duration-300 hover:text-[#c8a84b] hover:border-[#c8a84b] hover:bg-[rgba(20,30,70,0.8)] hover:shadow-[0_0_18px_rgba(200,168,75,0.8)] hover:scale-110 active:scale-95"
        >
          <FiExternalLink />
          Visit Website
        </a>
      </div>
    </div>
  );
};

const ProjectsSection = () => {
  return (
    <div className="flex justify-center mt-20">
      {/* LEFT ADS */}
      <div className="hidden xl:block w-40 mr-6">
        <Adsense slot="LEFT_AD_SLOT" />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex flex-col gap-20 mx-4 max-w-5xl">
        {projects.map((p, i) => (
          <ProjectCard key={i} project={p} reverse={i % 2 !== 0} />
        ))}
      </div>

      {/* RIGHT ADS */}
      <div className="hidden xl:block w-40 ml-6">
        <Adsense slot="RIGHT_AD_SLOT" />
      </div>
    </div>
  );
};

export default ProjectsSection;
