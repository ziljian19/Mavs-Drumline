import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { MapPin } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Events" };

export default async function EventsPage() {
  const [upcoming, past] = await Promise.all([
    prisma.event.findMany({
      where: { published: true, startDate: { gte: new Date() } },
      orderBy: { startDate: "asc" },
    }),
    prisma.event.findMany({
      where: { published: true, startDate: { lt: new Date() } },
      orderBy: { startDate: "desc" },
      take: 10,
    }),
  ]);

  return (
    <div className="pt-24 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Calendar</p>
          <h1 className="mt-3 font-display text-6xl text-white">EVENTS</h1>
        </div>

        <div className="mt-16">
          <h2 className="font-display text-3xl text-white mb-6">UPCOMING</h2>
          {upcoming.length === 0 ? (
            <p className="text-gray-500">No upcoming events. Check back soon!</p>
          ) : (
            <div className="space-y-4">
              {upcoming.map((event) => (
                <Link
                  key={event.id}
                  href={`/events/${event.slug}`}
                  className="group flex gap-6 rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-blue-500/40"
                >
                  <div className="text-center min-w-16">
                    <p className="text-2xl font-bold text-blue-400">
                      {new Date(event.startDate).getDate()}
                    </p>
                    <p className="text-xs text-gray-400 uppercase">
                      {new Date(event.startDate).toLocaleString("default", { month: "short" })}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white group-hover:text-blue-300">{event.title}</h3>
                    {event.location && (
                      <div className="flex items-center gap-1 mt-1 text-sm text-gray-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {event.location}
                      </div>
                    )}
                    {event.description && (
                      <p className="mt-2 text-sm text-gray-500 line-clamp-2">{event.description}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {past.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl text-gray-600 mb-6">PAST EVENTS</h2>
            <div className="space-y-2">
              {past.map((event) => (
                <div key={event.id} className="flex items-center gap-4 py-3 border-b border-white/5">
                  <p className="text-sm text-gray-500 w-32 shrink-0">{formatDate(event.startDate)}</p>
                  <p className="text-sm text-gray-400">{event.title}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
