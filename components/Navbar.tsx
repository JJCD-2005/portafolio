const links = [
  ["#proyectos", "Proyectos"],
  ["#experiencia", "Experiencia"],
  ["#sobre-mi", "Sobre mí"],
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-cobalt text-white">
      <nav aria-label="Principal" className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#inicio" className="font-display text-xl font-extrabold">
          <span aria-hidden>JJ</span>
          <span className="sr-only">Inicio</span>
        </a>
        <div className="flex items-center gap-3 text-xs font-medium sm:gap-7 sm:text-sm">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="py-2 hover:text-cable">{label}</a>
          ))}
          <a href="#contacto" className="rounded-full bg-cable px-3 py-2 font-semibold text-ink sm:px-4">Contacto</a>
        </div>
      </nav>
    </header>
  );
}
