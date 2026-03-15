"use client";
import { Shield, Code, User, Send } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <span className="text-cyan-500 font-bold text-xl tracking-tighter italic">JJ</span>
        
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#proyectos" className="hover:text-cyan-400 transition-colors flex items-center gap-2">
            <Code size={16} /> Proyectos
          </a>
          <a href="#sobre-mi" className="hover:text-cyan-400 transition-colors flex items-center gap-2">
            <User size={16} /> Sobre mí
          </a>
          <a href="#contacto" className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-full transition-all flex items-center gap-2">
            <Send size={14} /> Hablemos
          </a>
        </div>
      </div>
    </nav>
  );
}