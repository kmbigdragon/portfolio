"use client";

import {
  SiTypescript, SiGo, SiPython, SiReact, SiNextdotjs, SiTailwindcss,
  SiSpringboot, SiPostgresql, SiMongodb, SiRedis,
  SiDocker, SiNginx, SiCloudflare, SiGithub, SiGit,
  SiPostman,
} from "react-icons/si";

import {
  FaCode, FaServer, FaDatabase, FaTools, FaJava, FaLaptopCode,
} from "react-icons/fa";

type Tech = {
  icon: React.ReactNode;
  name: string;
  link: string;
};

type TechItem = {
  title: string;
  icon: React.ReactNode;
  techs: Tech[];
};

const data: TechItem[] = [
  {
    title: "Languages",
    icon: <FaCode />,
    techs: [
      { icon: <SiTypescript />, name: "TypeScript", link: "https://www.typescriptlang.org/" },
      { icon: <SiGo />, name: "Golang", link: "https://go.dev/" },
      { icon: <FaJava />, name: "Java", link: "https://www.java.com/" },
      { icon: <SiPython />, name: "Python", link: "https://www.python.org/" },
    ],
  },
  {
    title: "Frontend",
    icon: <FaLaptopCode />,
    techs: [
      { icon: <SiReact />, name: "React", link: "https://react.dev/" },
      { icon: <SiNextdotjs />, name: "Next.js", link: "https://nextjs.org/" },
      { icon: <SiTailwindcss />, name: "Tailwind", link: "https://tailwindcss.com/" },
    ],
  },
  {
    title: "Backend",
    icon: <FaServer />,
    techs: [
      { icon: <SiSpringboot />, name: "Spring", link: "https://spring.io/" },
      { icon: <SiGo />, name: "Golang", link: "https://go.dev/" },
    ],
  },
  {
    title: "Databases",
    icon: <FaDatabase />,
    techs: [
      { icon: <SiPostgresql />, name: "PostgreSQL", link: "https://www.postgresql.org/" },
      { icon: <SiMongodb />, name: "MongoDB", link: "https://www.mongodb.com/" },
      { icon: <SiRedis />, name: "Redis", link: "https://redis.io/" },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: <FaTools />,
    techs: [
      { icon: <SiGit />, name: "Git", link: "https://git-scm.com/" },
      { icon: <SiGithub />, name: "GitHub", link: "https://github.com/" },
      { icon: <SiDocker />, name: "Docker", link: "https://www.docker.com/" },
      { icon: <SiPostman />, name: "Postman", link: "https://www.postman.com/" },
      { icon: <SiNginx />, name: "Nginx", link: "https://nginx.org/" },
      { icon: <SiCloudflare />, name: "Cloudflare", link: "https://www.cloudflare.com/" },
    ],
  },
];

const TechCards = () => {
  return (
    <div className="flex flex-col gap-4 px-2">
      {data.map((item, i) => (
        <div key={i} className="group relative flex flex-col md:flex-row items-center md:justify-between gap-4 md:gap-6 p-4 md:p-5 bg-[rgba(10,20,50,0.6)] border border-[#2a6fd4]/30 rounded-xl backdrop-blur-md transition-all duration-300 hover:border-[#6FD3FF]/60 min-w-[75vw]">

          {/* LEFT */}
          <div className="flex items-center gap-3 md:gap-4 min-w-0 md:min-w-52">
            <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[rgba(10,20,50,0.7)] border border-[#2a6fd4]/40 text-[#6FD3FF] text-lg md:text-xl transition-all duration-300 group-hover:text-[#6FD3FF] group-hover:border-[#6FD3FF]">
              {item.icon}
            </div>

            <h1 className="text-base md:text-lg font-semibold text-[#6FD3FF] group-hover:text-[#6FD3FF]">
              {item.title}
            </h1>
          </div>

          {/* RIGHT */}
          <div className="flex flex-wrap gap-3 md:gap-5">
            {item.techs.map((tech, idx) => (
              <a key={idx} href={tech.link} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 w-16 cursor-pointer">
                <div className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-[rgba(10,20,50,0.7)] border border-[#2a6fd4]/30 text-base md:text-lg text-[#6FD3FF] transition-all duration-300 hover:text-[#c8a84b] hover:border-[#c8a84b] hover:shadow-[0_0_8px_rgba(200,168,75,0.6)] hover:scale-110">
                  {tech.icon}
                </div>

                <span className="text-[10px] md:text-[11px] text-gray-400">
                  {tech.name}
                </span>
              </a>
            ))}
          </div>

          {/* glow line */}
          <div className="absolute bottom-0 left-4 right-4 h-px bg-linear-to-r from-transparent via-[#2a6fd4]/40 to-transparent group-hover:via-[#6FD3FF]" />
        </div>
      ))}
    </div>
  );
};

export default TechCards;