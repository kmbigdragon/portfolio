"use client";

import Image from "next/image";

type Item = {
  logo: string;
  title: string;
  time: string;
  link: string;
  desc: string;
};

const data: Item[] = [
  {
    logo: "/LOGOHUS.png",
    title: "University of Science, Vietnam National University",
    time: "September 2023 - Present",
    link: "https://www.facebook.com/HusFanpage",
    desc: "Undergraduate student at the Faculty of Mathematics, Mechanics and Informatics, majoring in Mathematics and Computer Science.",
  },
  {
    logo: "/HAMICLOGO.png",
    title: "HUS Applied Mathematics and Informatics Club",
    time: "October 2023 - Present",
    link: "https://www.facebook.com/toantinhamic",
    desc: "Active member of HAMIC, currently serving as the 10th Head of the Web Design and Development Department. Led a variety of web projects.",
  },
  {
    logo: "/LogoDoan.png",
    title: "HUS Youth Union - Student Association Office",
    time: "October 2023 - Present",
    link: "https://www.facebook.com/doanthanhnienhoisinhvientruongdhkhoahoctunhien",
    desc: "Cooperator and Developer, took part in various activities and congresses.",
  },
  {
    logo: "/LOGODOICTVHSVVNTPHN.png",
    title: "Hanoi Student Association Collaborator Team",
    time: "March 2025 - Present",
    link: "https://www.facebook.com/profile.php?id=61578235862702",
    desc: "Participated in many of the city's activities, A80 parade, etc.",
  },
];

const WorkGrid = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-2">
      {data.map((item, i) => (
        <div
          key={i}
          className="group relative flex max-sm:flex-col gap-4 p-5 bg-[rgba(10,20,50,0.6)] border border-[#2a6fd4]/30 rounded-xl backdrop-blur-md transition-all duration-300 hover:border-[#c8a84b] hover:shadow-[0_0_20px_rgba(200,168,75,0.2)] hover:cursor-pointer"
          onClick={() => window.open(item.link)}
        >
          <div className="relative w-36 h-36 shrink-0 flex items-center self-center justify-center rounded-full bg-[rgba(10,20,50,0.7)] border border-[#2a6fd4]/40 transition-all duration-300 group-hover:border-[#c8a84b] group-hover:shadow-[0_0_15px_rgba(200,168,75,0.6)]">
            <Image
              src={item.logo}
              alt="logo"
              fill
              sizes="192px"
              className="object-contain p-4"
            />
          </div>

          <div className="flex flex-col gap-1">
            <h1 className="text-lg font-semibold text-[#6FD3FF] group-hover:text-[#c8a84b] transition-colors duration-300">
              {item.title}
            </h1>

            <h2 className="text-sm text-gray-400">{item.time}</h2>

            <p className="text-sm text-gray-300 leading-relaxed">{item.desc}</p>
          </div>

          <div className="absolute bottom-0 left-4 right-4 h-px bg-linear-to-r from-transparent via-[#2a6fd4]/40 to-transparent group-hover:via-[#c8a84b]" />
        </div>
      ))}
    </div>
  );
};

export default WorkGrid;
