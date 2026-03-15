"use client";
import { Mail, MessageSquare, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contacto" className="py-24 px-6 max-w-4xl mx-auto text-center">
      <div className="p-12 rounded-[2.5rem] bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 relative overflow-hidden">
        {/* Decoración */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl"></div>
        
        <h2 className="text-4xl font-black text-white mb-6">¿Tienes un proyecto en mente?</h2>
        <p className="text-slate-400 mb-10 text-lg">
          Estoy abierto a colaboraciones, proyectos freelance o simplemente a charlar sobre tecnología.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a 
            href="mailto:juanjoseca60@gmail.com" 
            className="flex items-center gap-3 px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-cyan-900/20"
          >
            <Mail size={20} /> Enviar Correo
          </a>
          <a 
            href="https://wa.me/+573175625084" 
            target="_blank"
            className="flex items-center gap-3 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-2xl transition-all border border-slate-700"
          >
            <MessageSquare size={20} className="text-cyan-500" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}