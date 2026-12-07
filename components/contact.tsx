export default function Contact() {
  return (
    <section id="contacto" className="bg-cable py-20 md:py-28">
      <div className="wrap">
        <h2 className="max-w-3xl text-4xl md:text-7xl">Hablemos de tu proyecto o vacante</h2>
        <p className="mt-5 text-lg">Estoy abierto a trabajo remoto, proyectos freelance y colaboraciones.</p>
        <a href="mailto:juanjoseca70@gmail.com" className="mt-8 inline-block break-all font-display text-2xl font-bold underline md:text-4xl">
          juanjoseca70@gmail.com
        </a>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="https://wa.me/573175625084" target="_blank" rel="noopener noreferrer" className="btn bg-ink text-white">Escribir por WhatsApp</a>
          <a href="https://github.com/JJCD-2005" target="_blank" rel="noopener noreferrer" className="btn border-2 border-ink">Ver GitHub</a>
        </div>
      </div>
    </section>
  );
}
