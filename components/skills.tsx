"use client";
import { motion } from "framer-motion";
import { Code2, Shield, Layout, Database, Terminal, Cpu } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend & App Dev",
    icon: <Layout className="text-cyan-400" size={20} />,
    skills: ["React", "Next.js", "Tailwind CSS", "Html", "CSS", "JavaScript"], 
  },
  {
    title: "Backend & Data",
    icon: <Database className="text-blue-400" size={20} />,
    skills: ["Node.js", "Flask", "PostgreSQL", "OpenCV", "MongoDB", "Python"]
  },
  {
    title: "Cybersecurity & Ops",
    icon: <Shield className="text-cyan-500" size={20} />,
    skills: ["Linux (Red Hat)", "Ethical Hacking", "Networks"]
  },
  {
    title: "Current Learning",
    icon: <Cpu className="text-purple-400" size={20} />,
    skills: ["Neural Networks","Machine Learning", "MediaPipe", "LSC Interpretation"]
  }
];

export default function Skills() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col mb-16 items-center text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Stack <span className="text-cyan-500">Tecnológico</span>
        </h2>
        <div className="h-1 w-16 bg-cyan-500 mt-4 rounded-full"></div>
        <p className="mt-6 text-slate-400 max-w-xl">
          Herramientas y tecnologías que utilizo para construir soluciones seguras y eficientes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-sm hover:bg-slate-800/40 transition-all group"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-slate-800 rounded-lg group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
                {category.title}
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span 
                  key={skill}
                  className="px-3 py-1 text-xs font-medium bg-slate-800/50 text-slate-300 border border-slate-700/50 rounded-md hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}