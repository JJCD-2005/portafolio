import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Skills from "@/components/skills";
import About from "@/components/about";   // <--- Importar
import Projects from "@/components/projects";
import Contact from "@/components/contact"; // <--- Importar

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Skills />
      <About />    {/* id="sobre-mi" */}
      <Projects /> {/* id="proyectos" */}
      <Contact />  {/* id="contacto" */}
      
      <footer className="py-10 text-center text-slate-600 text-sm border-t border-slate-900/50">
        © 2026 - Juan José - Pereira, Colombia
      </footer>
    </main>
  );
}