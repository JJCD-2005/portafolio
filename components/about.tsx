"use client";
import { motion } from "framer-motion";
import { User, GraduationCap, Award, Bold } from "lucide-react";

export default function About() {
  return (
    <section id="sobre-mi" className="py-24 px-6 bg-slate-900/20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col mb-16 items-start">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Sobre <span className="text-cyan-500">mí</span>
          </h2>
          <div className="h-1 w-16 bg-cyan-500 mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-slate-400 leading-relaxed text-lg">
            <p>
              Soy un apasionado de la Ingeniería de Sistemas, actualmente cursando séptimo semestre en la Universidad Libre. Mi enfoque se centra en la creación de soluciones que combinen la potencia de la Inteligencia Artificial con estándares rigurosos de Ciberseguridad.
            </p>
            <p>
              Me considero un aprendiz constante, disciplinado y orientado a resultados, siempre buscando escalar ideas complejas hacia productos funcionales y seguros.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 flex items-center gap-3">
                <GraduationCap className="text-cyan-500" size={24} />
                <span className="text-sm text-slate-200">7mo Semestre</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 flex items-center gap-3">
                <Award className="text-cyan-500" size={24} />
                <span className="text-sm text-slate-200">Certificado MinTic/Red Hat</span>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-slate-900 rounded-2xl p-8 border border-slate-800">
               <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                 <User size={20} className="text-cyan-500" /> Mi Filosofía
               </h3>
               <p className="text-slate-400 italic">
                 "La tecnología es el puente entre una idea abstracta y una solución que impacta vidas. Mi meta es construir puentes que sean tan seguros como innovadores."
               </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}