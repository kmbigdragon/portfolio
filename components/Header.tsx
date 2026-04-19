"use client";

import Image from "next/image";
import Link from "next/link";

const HexSVG = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 w-full h-full"
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* OUTER RING */}
    <path
      d="M 55 3 A 52 52 0 1 1 54.9 3"
      stroke="rgba(42,111,212,0.25)"
      strokeWidth="1.5"
      strokeDasharray="120 40"
      strokeLinecap="round"
    />

    {/* MAIN RING */}
    <path
      d="M 55 7 A 48 48 0 1 1 54.9 7"
      stroke="#c8a84b"
      strokeWidth="1.4"
      strokeDasharray="90 50"
      strokeLinecap="round"
      transform="rotate(40 55 55)"
    />

    {/* INNER GOLD */}
    <path
      d="M 55 15 A 40 40 0 1 1 54.9 15"
      stroke="rgba(200,168,75,0.22)"
      strokeWidth="0.8"
      strokeDasharray="70 40"
      strokeLinecap="round"
      transform="rotate(-25 55 55)"
    />

    {/* INNER BLUE */}
    <path
      d="M 55 20 A 35 35 0 1 1 54.9 20"
      stroke="rgba(42,111,212,0.35)"
      strokeWidth="0.7"
      strokeDasharray="60 50"
      strokeLinecap="round"
      transform="rotate(70 55 55)"
    />
  </svg>
);

const LineDiamondLeft = () => (
  <svg
    width="100"
    height="20"
    viewBox="0 0 120 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ filter: "drop-shadow(0 0 4px rgba(200,168,75,0.6))" }}
  >
    {/* line */}
    <line x1="20" y1="10" x2="120" y2="10" stroke="#c8a84b" strokeWidth="1.5" />

    {/* diamond */}
    <polygon
      points="10,10 16,4 22,10 16,16"
      stroke="#c8a84b"
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
);

const LineDiamondRight = () => (
  <svg
    width="100"
    height="20"
    viewBox="0 0 120 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ filter: "drop-shadow(0 0 4px rgba(200,168,75,0.6))" }}
  >
    {/* line */}
    <line x1="0" y1="10" x2="100" y2="10" stroke="#c8a84b" strokeWidth="1.5" />

    {/* diamond */}
    <polygon
      points="110,10 104,4 98,10 104,16"
      stroke="#c8a84b"
      strokeWidth="1.5"
      fill="none"
    />
  </svg>
);

const NavItem = ({ text, href }: { text: string; href: string }) => {
  return (
    <div className="nav-item relative group px-10 py-2 text-sm tracking-widest uppercase text-sky-200 hover:text-sky-300 cursor-pointer transition-all duration-300 font-thin">
      <a className="hover:scale-105 active:scale-95" href={`#${href}`}>
        {text}
      </a>

      <span className="absolute left-0 bottom-0 h-px w-full bg-linear-to-r from-transparent via-[#c8a84b] to-transparent scale-x-0 origin-center transition-transform duration-300 group-hover:scale-x-100" />
    </div>
  );
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 h-28 flex items-center justify-center bg-linear-to-b from-[#0b1a2a]/90 to-transparent w-full">
      {/* CONTAINER */}
      <div className="relative flex items-center w-full max-w-280 h-12 max-xl:hidden">
        {/* LEFT NAV */}
        <div className="flex flex-1 justify-end items-center gap-6">
          <NavItem text="Experiences" href="experiences" />
          <div className="font-thin text-gray-400"> \ </div>
          <NavItem text="Skills" href="skills" />
        </div>

        {/* CENTER GROUP */}
        <div className="flex items-center gap-4 px-4">
          <LineDiamondLeft />

          <Link
            href="/"
            className="logo-wrapper relative w-27.5 h-27.5 flex items-center justify-center"
          >
            <div className="logo-ring">
              <HexSVG />
            </div>

            <Image
              src="/BIGDRAGONLOGO.png"
              alt="BIG DRAGON"
              loading="eager"
              fill
              sizes="95"
              className="object-contain relative z-10 hover:scale-110 active:scale-95 duration-300 drop-shadow-[0_0_8px_rgba(200,168,75,0.8)]"
            />
          </Link>

          <LineDiamondRight />
        </div>

        {/* RIGHT NAV */}
        <div className="flex flex-1 justify-start items-center gap-6">
          <NavItem text="Projects" href="projects" />
          <div className="font-thin text-gray-400"> / </div>
          <NavItem text="Contact" href="contact" />
        </div>
      </div>
      <div className="flex items-center gap-2 px-2 xl:hidden">
        <LineDiamondLeft />

        <Link
          href="/"
          className="logo-wrapper relative w-27.5 h-27.5 flex items-center justify-center"
        >
          <div className="logo-ring">
            <HexSVG />
          </div>
          <Image
            src="/BIGDRAGONLOGO.png"
            alt="BIG DRAGON"
            loading="eager"
            fill
            sizes="95"
            className="object-contain relative z-10 hover:scale-110 active:scale-95 duration-300 drop-shadow-[0_0_8px_rgba(200,168,75,0.8)]"
          />
        </Link>

        <LineDiamondRight />
      </div>
    </header>
  );
};

export default Header;
