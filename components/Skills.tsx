import TechCards from "./skills/TechCards";

const Skills = () => {
  return (
    <div
      className="flex flex-col py-24 gap-8 font-[kode_mono] max-w-269.5 items-center"
      id="skills"
    >
      <h2 className="pt-12 text-4xl font-bold text-shimmer text-center">
        TECHNICAL SKILLS
      </h2>
      <TechCards />
    </div>
  );
};

export default Skills;
