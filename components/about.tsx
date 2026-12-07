export default function About() {
  return (
    <section id="sobre-mi" className="bg-white py-20 md:py-28">
      <div className="wrap grid gap-8 md:grid-cols-[1fr_1.4fr]">
        <h2 className="text-4xl md:text-6xl">Sobre mí</h2>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          <p>Estoy próximo a graduarme de Ingeniería de Sistemas en la Universidad Libre; solo me falta entregar el proyecto de grado. Me interesa unir la inteligencia artificial con buenas prácticas de ciberseguridad.</p>
          <p>Soy disciplinado, aprendo de forma constante y me enfoco en entregar productos que funcionen y sean seguros.</p>
          <p className="font-semibold">Certificado MinTIC / Red Hat.</p>
        </div>
      </div>
    </section>
  );
}
