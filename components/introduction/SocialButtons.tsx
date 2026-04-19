import Image from "next/image";
import { FaLinkedinIn, FaGithub, FaFilePdf } from "react-icons/fa";

const SocialButtons = () => {
  return (
    <div className="flex items-center gap-4 max-md:justify-center">
      <a
        href="https://ithus.bigdragon.info.vn"
        target="_blank"
        title="itHUS"
        rel="noopener noreferrer"
        className="max-md:text-sm w-28 md:w-46 h-11 font-bold flex gap-1 items-center justify-center rounded-full bg-[rgba(14,51,57,0.7)] border border-[#2aadd4]/40 text-[#29D9B9] transition-all duration-300 hover:text-[#c8a84b] hover:border-[#c8a84b] hover:shadow-[0_0_15px_rgba(200,168,75,0.8)] hover:scale-110 active:scale-95"
      >
        <Image src="/itHUS_LOGO.ico" alt="itHUS" width={50} height={50} />
        <div>Visit itHUS</div>
      </a>
      <a
        href="/Tran_Minh_s_CV.pdf"
        target="_blank"
        title="CV"
        rel="noopener noreferrer"
        className="w-24 h-11 font-bold flex gap-1 items-center justify-center rounded-full bg-[rgba(57,14,14,0.7)] border border-[#d92929]/40 text-[rgb(255,150,150)] transition-all duration-300 hover:text-[#c8a84b] hover:border-[#c8a84b] hover:shadow-[0_0_15px_rgba(200,168,75,0.8)] hover:scale-110 active:scale-95"
      >
        <FaFilePdf />
        <div>My CV</div>
      </a>
      <a
        href="https://linkedin.com/in/kuanminbigdragon/"
        target="_blank"
        title="LinkedIn"
        rel="noopener noreferrer"
        className="w-11 h-11 flex items-center justify-center rounded-full bg-[rgba(10,20,50,0.7)] border border-[#2a6fd4]/40 text-[#6FD3FF] transition-all duration-300 hover:text-[#c8a84b] hover:border-[#c8a84b] hover:shadow-[0_0_15px_rgba(200,168,75,0.8)] hover:scale-110 active:scale-95"
      >
        <FaLinkedinIn size={18} />
      </a>

      <a
        href="https://github.com/kmbigdragon"
        target="_blank"
        title="GitHub"
        rel="noopener noreferrer"
        className="w-11 h-11 flex items-center justify-center rounded-full bg-[rgba(10,20,50,0.7)] border border-[#2a6fd4]/40 text-[#6FD3FF] transition-all duration-300 hover:text-[#c8a84b] hover:border-[#c8a84b] hover:shadow-[0_0_15px_rgba(200,168,75,0.8)] hover:scale-110 active:scale-95"
      >
        <FaGithub size={18} />
      </a>
    </div>
  );
};

export default SocialButtons;
