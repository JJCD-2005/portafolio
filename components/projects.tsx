"use client";
import { useState } from "react";

const projects = [
  {
    title: "Sentinel TLS Auditor",
    description: "Auditoría de red que identifica servicios abiertos, evalúa TLS/SSL y genera reportes PDF con recomendaciones basadas en IA y referencias a ISO 27001 y NIST.",
    category: "Ciberseguridad",
    tags: ["Python", "TLS", "Groq"],
    github: "https://github.com/JJCD-2005/Sentinel-Scanner",
  },
  {
    title: "AI Research Assistant",
    description: "Asistente que apoya procesos de investigación con procesamiento de lenguaje natural.",
    category: "IA",
    tags: ["Python", "LangChain", "Groq"],
    github: "https://github.com/JJCD-2005/Ai-research-Assistant",
  },
  {
    title: "Gestor de Activos",
    description: "Sistema web para administrar activos financieros y hacer seguimiento de un portafolio.",
    category: "Web",
    tags: ["Flask", "SQLAlchemy", "SQLite"],
    github: "https://github.com/JJCD-2005/Gestor-de-activos--Flask-",
    demo: "https://gestor-activos-demo.onrender.com",
  },
  {
    title: "Optimizador de rutas de vehículos",
    description: "Calcula la flota mínima para el problema de programación de vehículos con múltiples depósitos, con emparejamiento en grafos y resultados reproducibles.",
    category: "Algoritmos",
    tags: ["Python", "Grafos", "Optimización"],
    github: "https://github.com/JJCD-2005/Heuristicas_final",
  },
  {
    title: "Jarvis, asistente de noticias",
    description: "Asistente de terminal y voz que conversa sobre noticias tomadas de fuentes RSS y las lee en voz alta.",
    category: "IA",
    tags: ["Python", "RSS", "Voz"],
    github: "https://github.com/JJCD-2005/JarvisNews",
  },
  {
    title: "Recolector de noticias de carreteras",
    description: "Reúne noticias sobre carreteras de México en paralelo, las filtra y genera un informe en Word.",
    category: "Automatización",
    tags: ["Python", "aiohttp", "RSS"],
    github: "https://github.com/JJCD-2005/RecolectorInformacionMexico",
  },
  {
    title: "Talleres de Android",
    description: "Módulos de programación móvil: tareas, finanzas, clima, noticias y recetas.",
    category: "Móvil",
    tags: ["Kotlin", "Jetpack Compose"],
    github: "https://github.com/JJCD-2005/JetpackCompose",
  },
];

const categories = ["Todos", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [filter, setFilter] = useState("Todos");
  const visible = projects.filter((p) => filter === "Todos" || p.category === filter);

  return (
    <section id="proyectos" className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="text-4xl md:text-6xl">Proyectos</h2>
        <div role="group" aria-label="Filtrar proyectos por categoría" className="mt-7 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className="cursor-pointer rounded-full border-2 border-ink px-4 py-1.5 text-sm font-semibold aria-pressed:bg-ink aria-pressed:text-white"
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-10 border-t-2 border-ink">
          {visible.map((p) => (
            <li key={`${filter}-${p.title}`} className="appear border-b-2 border-ink">
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-3 px-2 py-8 transition-colors hover:bg-cable md:grid-cols-[1fr_1.2fr] md:gap-10 md:px-5"
              >
                <h3 className="text-3xl md:text-4xl">{p.title}</h3>
                <div>
                  <p className="max-w-xl leading-relaxed">{p.description}</p>
                  <p className="mt-3 text-sm font-semibold text-cobalt group-hover:text-ink">{p.tags.join(", ")}</p>
                  <p className="mt-3 text-sm font-semibold underline">Ver código en GitHub</p>
                </div>
              </a>
              {p.demo && (
                <div className="px-2 pb-8 md:px-5">
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn bg-cobalt text-white">Ver demo</a>
                  <p className="mt-2 text-sm">Entra con usuario demo y contraseña demo1234. La primera carga puede tardar un minuto.</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
