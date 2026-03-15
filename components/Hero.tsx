"use client";
import { motion } from "framer-motion";
import { Download, ChevronDown, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Luces de fondo (Glow effects) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-4xl mx-auto text-center">
        {/* Badge superior animado */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 mb-8 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-[0.2em]">
            SÉPTIMO SEMESTRE | SISTEMAS
          </span>
        </motion.div>
        
        {/* Título Principal con Gradiente */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-6"
        >
          Ingeniería que <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-600">
            escala ideas.
          </span>
        </motion.h1>

        {/* Descripción Breve */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-4 text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-light"
        >
          Desarrollador enfocado en software seguro, visión artificial y 
          arquitecturas escalables. Estudiante de la Universidad Libre.
        </motion.p>

        {/* Botones de Acción */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-5"
        >
          <a 
            href="#proyectos"
            className="group px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-cyan-900/20 flex items-center gap-2"
          >
            Explorar Proyectos
            <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform" />
          </a>
          
          <a 
            href="/hoja-de-vida.pdf" 
            download="CV_Juan_Jose.pdf"
            className="px-8 py-4 bg-slate-900 border border-slate-800 hover:border-slate-700 text-white font-bold rounded-2xl transition-all flex items-center gap-2 group"
          >
            <Download size={18} className="text-cyan-500 group-hover:scale-110 transition-transform" />
            Descargar CV
          </a>
        </motion.div>
      </div>

      {/* Indicador visual de Scroll (Línea minimalista) */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500/50 to-transparent" />
      </motion.div>
    </section>
  );
}