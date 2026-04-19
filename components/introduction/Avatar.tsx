"use client";

import Image from "next/image";

const Avatar = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="avatar-bounce relative w-80 h-80 rounded-full border-sky-500 border-2 overflow-hidden shadow-[0_0_20px_rgba(42,111,212,0.5)]">
        <Image
          src="/dragon.jpg"
          alt="avatar"
          fill
          loading="eager"
          sizes="320"
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default Avatar;