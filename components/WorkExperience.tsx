import WorkGrid from "./experiences/WorkGrid";

const WorkExperience = () => {
  return (
    <div
      className="flex flex-col py-24 gap-8 font-[kode_mono] max-w-269.5 items-center"
      id="experiences"
    >
      <h2 className="pt-12 text-4xl font-bold text-shimmer text-center">
        WORKING EXPERIENCES
      </h2>
      <WorkGrid />
    </div>
  );
};

export default WorkExperience;
