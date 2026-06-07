import Link from "next/link";

export const metadata = {
  title: "About",
  description:
    "Founded in 2003, the Mavs Drumline is the official drumline of the Dallas Mavericks — delivering high-energy live percussion to games, events, and fan experiences.",
};

const timeline = [
  { year: "2003", event: "Mavs Drumline founded as the official drumline of the Dallas Mavericks." },
  { year: "2006", event: "Performed at the NBA All-Star Game in Houston, TX." },
  { year: "2010", event: "Featured at the NBA All-Star Game at AT&T Stadium in Arlington, TX." },
  { year: "Today", event: "Continuing to set the standard as one of the NBA's top drumline entertainment groups." },
];

const values = [
  { label: "Energy", description: "Consistent, high-level energy to every game and every performance — no exceptions." },
  { label: "Precision", description: "Clean execution, tight timing, and rudimental excellence that represents the Mavericks brand." },
  { label: "Professionalism", description: "From call time to final note, members carry themselves with accountability and pride." },
  { label: "Mentorship", description: "Experienced members help newer members grow and understand the culture of the group." },
  { label: "Teamwork", description: "A team-first mentality where individual success serves the group's collective impact." },
  { label: "Entertainment", description: "It's not just about playing drums — it's about crowd engagement, presence, and impact." },
];

const performances = [
  "Pregame warmups and player introductions",
  "Michelob Ultra Sound Stage features",
  "60–80 second on-court spotlight performances",
  "Concourse and plaza-style appearances",
  "Promotional and fan experience events",
  "NBA special events and All-Star appearances",
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-24">
      {/* Hero */}
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Est. 2003</p>
        <h1 className="mt-3 font-display text-6xl text-white lg:text-7xl">
          THE OFFICIAL DRUMLINE OF THE DALLAS MAVERICKS
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-400">
          The Mavs Drumline brings high-energy live percussion to every Dallas Mavericks home game,
          combining powerful rhythms, crowd interaction, and professional showmanship. Founded in 2003,
          we&apos;ve become a signature part of the Mavericks entertainment experience and one of the
          NBA&apos;s top drumline performers.
        </p>
      </div>

      {/* What We Do */}
      <div className="mt-24 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">What We Do</p>
              <h2 className="mt-3 font-display text-5xl text-white">MORE THAN MUSIC — IT&apos;S A TRADITION</h2>
              <p className="mt-6 text-lg leading-relaxed text-gray-400">
                From explosive pregame features to on-court spotlight performances, the Mavs Drumline
                is woven into the fabric of game day at the American Airlines Center. We perform from
                the Michelob Ultra Sound Stage, court level, concourses, and beyond — wherever the
                energy needs to be raised.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-gray-400">
                Our members are skilled percussionists and performers who bring precision, personality,
                and intensity to every moment. We don&apos;t just play music — we build atmosphere,
                drive excitement, and help create the memories that make Mavs fans proud.
              </p>
              <Link
                href="/booking"
                className="mt-8 inline-block rounded-md bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Book Us for Your Event
              </Link>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4">Performance Settings</p>
              {performances.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 px-5 py-4">
                  <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-400" />
                  <p className="text-sm text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-24 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Our Story</p>
          <h2 className="mt-3 font-display text-5xl text-white">TWO DECADES OF EXCELLENCE</h2>
        </div>

        <div className="mt-12 space-y-0">
          {timeline.map((item, i) => (
            <div key={item.year} className="flex gap-8">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-blue-500 bg-gray-950">
                  <div className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                </div>
                {i < timeline.length - 1 && (
                  <div className="mt-1 w-px flex-1 bg-blue-900/50" style={{ minHeight: "48px" }} />
                )}
              </div>
              <div className="pb-10">
                <p className="font-display text-2xl text-blue-400">{item.year}</p>
                <p className="mt-1 text-gray-300">{item.event}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Values / Culture */}
      <div className="mt-8 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Our Culture</p>
            <h2 className="mt-3 font-display text-5xl text-white">WHAT WE STAND FOR</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.label} className="rounded-xl border border-white/10 bg-white/5 p-6">
                <h3 className="font-display text-2xl text-blue-400">{v.label.toUpperCase()}</h3>
                <p className="mt-2 text-sm text-gray-400">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* What We Look For */}
      <div className="mt-24 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Join the Group</p>
        <h2 className="mt-3 font-display text-5xl text-white">WHAT WE LOOK FOR</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
          The Mavs Drumline looks for performers who are strong musicians, reliable teammates, and
          confident entertainers. Members should play with precision, learn music quickly, perform in
          front of large crowds, and adapt to the fast pace of live sports entertainment.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-500">
          Ideal performers bring strong timing, clean technique, positive energy, professionalism,
          and a team-first attitude. It&apos;s about performance, presence, and crowd impact — not
          just playing drums.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/contact"
            className="rounded-md bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Get in Touch
          </Link>
          <Link
            href="/booking"
            className="rounded-md border border-white/20 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Book Us
          </Link>
        </div>
      </div>
    </div>
  );
}
