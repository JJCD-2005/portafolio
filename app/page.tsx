import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Skills from "@/components/skills";
import About from "@/components/about";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer className="bg-ink py-8 text-sm text-paper/70">
        <p className="wrap">© 2026 Juan José Cadavid. Pereira, Colombia.</p>
      </footer>
    </>
  );
}
