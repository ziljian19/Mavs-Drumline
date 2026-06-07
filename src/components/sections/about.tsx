export function AboutSection() {
  const stats = [
    { value: "10+", label: "Years of Performance" },
    { value: "50+", label: "Members Strong" },
    { value: "200+", label: "Events Performed" },
    { value: "1", label: "Championship City" },
  ];

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Who We Are</p>
            <h2 className="mt-3 font-display text-5xl text-white lg:text-6xl">
              PRECISION.<br />PASSION.<br />POWER.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-400">
              The Mavs Drumline is one of Dallas&apos;s premier percussion ensembles, delivering
              high-energy performances that electrify crowds at NBA games, corporate events,
              festivals, and more.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-400">
              Our members represent some of the most talented musicians in the region, united
              by a shared commitment to excellence and a love for the art of drumline.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm"
              >
                <p className="font-display text-5xl text-blue-400">{stat.value}</p>
                <p className="mt-2 text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
