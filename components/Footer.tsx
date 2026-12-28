"use client";

import Image from "next/image";

const Footer = () => {
  return (
    <footer className="relative mt-24 w-full">
      {/* glow line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] h-px bg-linear-to-r from-transparent via-[#2a6fd4]/40 to-transparent" />

      <div className="bg-[rgba(10,20,50,0.6)] backdrop-blur-lg border-t border-[#2a6fd4]/20">
        <div className="max-w-7xl px-8 mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="relative w-60 h-60 opacity-80 hover:opacity-100 transition">
            <Image
              src="/BIGDRAGONLOGO.png"
              alt="Big DragoN"
              fill
              className="max-lg:scale-150 object-contain object-center drop-shadow-[0_0_10px_rgba(42,111,212,0.5)]"
            />
          </div>

          <div className="hidden lg:block relative w-60 h-60 opacity-80 hover:opacity-100 transition">
            <Image
              src="/itHUS_LOGO.ico"
              alt="itHUS"
              fill
              className="object-contain object-center drop-shadow-[0_0_10px_rgba(42,111,212,0.5)]"
            />
          </div>

          <div className="hidden lg:block relative w-60 h-60 opacity-80 hover:opacity-100 transition">
            <Image
              src="/LOGOHUS.png"
              alt="HUS"
              fill
              className="object-contain object-center drop-shadow-[0_0_10px_rgba(42,111,212,0.5)]"
            />
          </div>

          <div className="hidden lg:block relative w-36 h-36 opacity-80 hover:opacity-100 transition">
            <Image
              src="/TCTwhite.png"
              alt="MIM"
              fill
              className="object-contain object-center drop-shadow-[0_0_10px_rgba(42,111,212,0.5)]"
            />
          </div>

          <div className="hidden lg:block relative w-26 h-26 opacity-80 hover:opacity-100 transition">
            <Image
              src="/HAMICLOGO.png"
              alt="HAMIC"
              fill
              className="object-contain object-center drop-shadow-[0_0_10px_rgba(42,111,212,0.5)]"
            />
          </div>
        </div>

        <div className="w-full flex justify-center mt-4">
          <div className="w-[60%] h-px bg-linear-to-r from-transparent via-[#2a6fd4]/40 to-transparent" />
        </div>

        <p className="text-sm text-gray-400 text-center py-3">
          © 2026 Kuan Min - Big DragoN. All rights reserved.{" "}
          <a
            href="https://ithus.bigdragon.info.vn/privacy"
            className="underline underline-offset-2 transition hover:text-white"
          >
            Privacy Policy
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
