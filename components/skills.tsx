const groups = [
  ["Redes y seguridad", "Redes, Linux (Red Hat), hacking ético"],
  ["Backend y datos", "Python, Flask, Node.js, PostgreSQL, MongoDB, OpenCV"],
  ["Frontend", "React, Next.js, Tailwind CSS, JavaScript, HTML, CSS"],
  ["Aprendiendo ahora", "Redes neuronales, machine learning, MediaPipe, interpretación de LSC"],
];

export default function Skills() {
  return (
    <section className="py-20 md:py-28">
      <div className="wrap">
        <h2 className="text-4xl md:text-6xl">Con qué trabajo</h2>
        <dl className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
          {groups.map(([name, list]) => (
            <div key={name} className="border-t-4 border-cobalt pt-4">
              <dt className="font-display text-xl font-bold">{name}</dt>
              <dd className="mt-2 text-lg leading-relaxed">{list}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
