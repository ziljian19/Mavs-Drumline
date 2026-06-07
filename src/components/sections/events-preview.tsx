import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Calendar, MapPin } from "lucide-react";

async function getUpcomingEvents() {
  try {
    return await prisma.event.findMany({
      where: { published: true, startDate: { gte: new Date() } },
      orderBy: { startDate: "asc" },
      take: 3,
    });
  } catch {
    return [];
  }
}

export async function EventsPreview() {
  const events = await getUpcomingEvents();

  return (
    <section className="py-24 bg-white/[0.02]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Calendar</p>
            <h2 className="mt-3 font-display text-5xl text-white">UPCOMING EVENTS</h2>
          </div>
          <Link href="/events" className="hidden text-sm text-gray-400 hover:text-white sm:block">
            View all events →
          </Link>
        </div>

        {events.length === 0 ? (
          <p className="mt-12 text-center text-gray-500">No upcoming events. Check back soon!</p>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <Link
                key={event.id}
                href={`/events/${event.slug}`}
                className="group rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-blue-500/40 hover:bg-white/10"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                  {formatDate(event.startDate)}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white group-hover:text-blue-300">
                  {event.title}
                </h3>
                {event.location && (
                  <div className="mt-3 flex items-center gap-1 text-sm text-gray-400">
                    <MapPin className="h-3.5 w-3.5" />
                    {event.location}
                  </div>
                )}
                {event.description && (
                  <p className="mt-3 text-sm text-gray-500 line-clamp-2">{event.description}</p>
                )}
              </Link>
            ))}
          </div>
        )}

        <div className="mt-8 text-center sm:hidden">
          <Link href="/events" className="text-sm text-blue-400 hover:text-blue-300">
            View all events →
          </Link>
        </div>
      </div>
    </section>
  );
}
