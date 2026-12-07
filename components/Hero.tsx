// Topología en estrella: cada nodo es un área de trabajo
const nodes = [
  { x: 80, y: 70, label: "Redes" },
  { x: 400, y: 60, label: "Seguridad" },
  { x: 420, y: 320, label: "Python" },
  { x: 90, y: 340, label: "Web" },
  { x: 250, y: 400, label: "IA" },
];

export default function Hero() {
  return (
    <section id="inicio" className="overflow-hidden bg-cobalt text-white">
      <div className="wrap grid items-center gap-8 py-14 md:grid-cols-[1.15fr_1fr] md:py-24">
        <div>
          <h1 className="text-6xl leading-[0.92] sm:text-7xl lg:text-8xl">Juan José Cadavid</h1>
          <p className="mt-6 max-w-md text-lg text-white/90 md:text-xl">
            Conecto redes, protejo servicios y construyo aplicaciones con Python. Estoy por graduarme de Ingeniería de Sistemas en la Universidad Libre, en Pereira.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#proyectos" className="btn bg-cable text-ink">Ver proyectos</a>
            <a href="/hoja-de-vida.pdf" download="CV_Juan_Jose_Cadavid.pdf" className="btn border-2 border-white/60">Descargar CV</a>
          </div>
        </div>

        <svg viewBox="0 0 500 460" role="img" aria-label="Diagrama de red que une redes, seguridad, Python, web e inteligencia artificial" className="mx-auto w-full max-w-md">
          {nodes.map((n, i) => (
            <g key={n.label} fill="none" strokeWidth="3">
              <path d={`M250 215 L${n.x} ${n.y}`} stroke="white" strokeOpacity="0.35" />
              <path d={`M250 215 L${n.x} ${n.y}`} pathLength={100} stroke="#ffc62b" strokeWidth="10" strokeLinecap="round" className="packet" style={{ animationDelay: `${i * -0.6}s` }} />
            </g>
          ))}
          <rect x="185" y="185" width="130" height="60" rx="8" fill="#0c1440" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={197 + (i % 6) * 18} y={i < 6 ? 199 : 219} width="12" height="12" rx="2" fill={i % 5 === 0 ? "#ffc62b" : "#7f93ee"} />
          ))}
          {nodes.map((n) => (
            <g key={n.label}>
              <rect x={n.x - 58} y={n.y - 20} width="116" height="40" rx="20" fill="white" />
              <text x={n.x} y={n.y + 6} textAnchor="middle" fill="#0c1440" fontSize="17" fontWeight="600">{n.label}</text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
