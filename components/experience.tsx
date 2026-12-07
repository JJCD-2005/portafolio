const items = [
  {
    date: "Oct a dic 2026",
    title: "Practicante de infraestructura de red",
    place: "Energía de Pereira",
    detail: "Inventario y topología de red, cableado, instalación de un switch Aruba de 48 puertos, marcación de puntos y soporte.",
  },
  {
    date: "Mar 2026",
    title: "Segundo puesto en reto de ciberseguridad",
    place: "Hackathon Pereira",
    detail: "Convocado por MinTIC, IU Training, Universidad de Antioquia y Universidad de Caldas.",
  },
];

export default function Experience() {
  return (
    <section id="experiencia" className="bg-ink py-20 text-white md:py-28">
      <div className="wrap">
        <h2 className="text-4xl md:text-6xl">Experiencia</h2>
        <ol className="mt-12 border-l-4 border-cable">
          {items.map((it) => (
            <li key={it.title} className="relative pb-12 pl-7 last:pb-0 md:pl-12">
              <span aria-hidden className="absolute -left-3 top-1 size-5 rounded-full bg-cable" />
              <p className="text-sm font-semibold text-cable">{it.date}</p>
              <h3 className="mt-1 text-2xl md:text-3xl">{it.title}</h3>
              <p className="mt-1 font-semibold">{it.place}</p>
              <p className="mt-3 max-w-2xl leading-relaxed text-white/80">{it.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
