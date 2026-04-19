import Avatar from "./introduction/Avatar";
import SocialButtons from "./introduction/SocialButtons";
import { SiDevbox } from "react-icons/si";

const Introduction = () => {
  return (
    <div className="flex flex-row max-xl:flex-col pt-24 gap-20 font-[kode_mono]" id="introduction">
      <div className="flex flex-col justify-center max-w-156 max-xl:max-w-[80vw] gap-3 pt-12">
        <div className="flex flex-row">
          <div className="flex flex-col gap-2 w-full">
            <h1 className="text-[#6FD3FF] font-black text-4xl">
              Tran Dang Quang Minh
            </h1>
            <h2 className="text-amber-300 font-black text-4xl">Big DragoN</h2>
            <p className="text-2xl font-thin text-shadow-2xs text-shimmer">Fullstack Software Engineer</p>
          </div>
          <SiDevbox className="text-5xl border-3 p-1 rounded-full text-[#6FD3FF]" />
        </div>
        <p className="md:text-justify text-shadow-sky-300 text-shadow-2xs">
          I am pursuing a career in Software Engineering, specializing in Web
          Development. My work focuses on building high-performance web
          applications and statistical systems for management, research, and
          development, with an emphasis on algorithm and optimization.
        </p>
        <SocialButtons />
      </div>
      <Avatar />
    </div>
  );
};

export default Introduction;
