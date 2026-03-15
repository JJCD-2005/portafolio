"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github, Bot, Database, Code2, ShieldCheck } from "lucide-react";

const projects = [
  {
    title: "AI Research Assistant",
    description: "Asistente inteligente diseñado para optimizar procesos de investigación mediante el procesamiento de lenguaje natural.",
    tags: ["Python", "NLP", "OpenAI API"],
    icon: <Bot className="text-cyan-400" size={24} />,
    github: "https://github.com/JJCD-2005/Ai-research-Assistant",
    demo: "#"
  },
  {
    title: "Gestor de Activos",
    description: "Sistema integral para la administración de activos financieros y seguimiento de portafolio en tiempo real.",
    tags: ["Flask", "PostgreSQL", "Tailwind"],
    icon: <Database className="text-cyan-400" size={24} />,
    github: "https://github.com/JJCD-2005/Gestor-de-activos--Flask-",
    demo: "#"
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col mb-16 items-start">
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Proyectos <span className="text-cyan-500 underline decoration-cyan-500/20 underline-offset-8">Seleccionados</span>
        </h2>
        <p className="mt-4 text-slate-400 max-w-xl">
          Una muestra de mi trabajo en inteligencia artificial, desarrollo backend y soluciones de software seguro.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="group relative flex flex-col p-8 rounded-[2.5rem] bg-slate-900/40 border border-slate-800/50 backdrop-blur-xl hover:border-cyan-500/30 transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[2.5rem]" />
            
            <div className="relative z-10 flex flex-col h-full">
              <div className="mb-6 p-3 bg-slate-800/80 w-fit rounded-2xl border border-slate-700 shadow-inner group-hover:scale-110 transition-transform">
                {project.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-400 leading-relaxed mb-6 text-sm flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-tighter font-bold px-3 py-1 bg-slate-800/80 border border-slate-700 rounded-lg text-slate-300 group-hover:border-cyan-500/30 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-6 pt-6 border-t border-slate-800/50">
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                >
                  <Github size={16} /> CÓDIGO
                </a>
                <a 
                  href={project.demo} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
                >
                  <ExternalLink size={16} /> DEMO
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}