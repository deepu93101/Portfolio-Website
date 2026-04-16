import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";
import Resume from "@/components/Resume";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <main className="relative bg-[#121212] selection:bg-indigo-500/30 text-white font-sans">
      <Navbar />
      
      {/* 500vh container for the scrolling narrative */}
      <div className="relative h-[500vh]">
        <ScrollyCanvas />
        <Overlay />
      </div>

      {/* Renders naturally below the scroll section */}
      <div className="relative z-20 bg-[#121212]">
        <About />
        <Skills />
        <Resume />
        <Projects />
        <Footer />
      </div>
    </main>
  );
}
