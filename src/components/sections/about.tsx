export function AboutSection() {
  const stats = [
    { value: "2003", label: "Year Founded" },
    { value: "20+", label: "Seasons of Excellence" },
    { value: "2", label: "NBA All-Star Appearances" },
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
              Founded in 2003, the Mavs Drumline is the official drumline of the Dallas
              Mavericks — bringing explosive live percussion to every home game on the
              Michelob Ultra Sound Stage. Known for high-energy beats and precision, we&apos;ve
              earned our reputation as one of the NBA&apos;s top performers.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-400">
              From the 2006 NBA All-Star Game in Houston to the 2010 All-Star Game at AT&amp;T
              Stadium in Arlington, the Mavs Drumline is more than entertainment — it&apos;s a
              tradition of excellence that keeps fans on their feet.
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
