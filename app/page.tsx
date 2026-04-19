import Header from "@/components/Header";
import VideoBackground from "@/components/VideoBackground";
import Introduction from "@/components/Introduction";
import WorkExperience from "@/components/WorkExperience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Adsense from "@/components/Adsense";

export default function Home() {
  return (
    <>
      <VideoBackground />
      <div
        style={{
          position: "relative",
          minHeight: "100vh",
          color: "white",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `
              radial-gradient(circle at center, rgba(20, 60, 100, 0.4), rgba(0, 0, 0, 0.7))
            `,
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(255,255,255,0.1)",
            zIndex: 0,
          }}
        />

        <div
          style={{ position: "relative", zIndex: 1 }}
          className="flex flex-col items-center gap-10"
        >
          <Header />
          <Introduction />
          <WorkExperience />
          <Skills />
          <Projects />
          <Contact />
          <Adsense slot="BOTTOM_AD_SLOT" />
          <Footer />
        </div>
      </div>
    </>
  );
}
