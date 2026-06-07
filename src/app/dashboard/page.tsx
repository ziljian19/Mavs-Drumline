import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { Calendar, User } from "lucide-react";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const session = await auth();

  const [upcomingEvents, mySchedule] = await Promise.all([
    prisma.event.findMany({
      where: { published: true, startDate: { gte: new Date() } },
      orderBy: { startDate: "asc" },
      take: 5,
    }),
    prisma.scheduleItem.findMany({
      where: { startDate: { gte: new Date() } },
      orderBy: { startDate: "asc" },
      take: 5,
      include: { createdBy: { select: { name: true } } },
    }),
  ]);

  return (
    <div className="max-w-4xl">
      <div>
        <h1 className="font-display text-4xl text-white">
          WELCOME BACK, {session?.user?.name?.toUpperCase() ?? "MEMBER"}
        </h1>
        <p className="mt-1 text-gray-400">Here&apos;s what&apos;s coming up.</p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {/* Upcoming public events */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-blue-400">
            <Calendar className="h-4 w-4" />
            Upcoming Events
          </div>
          <ul className="mt-4 space-y-3">
            {upcomingEvents.length === 0 && (
              <li className="text-sm text-gray-500">No upcoming events.</li>
            )}
            {upcomingEvents.map((event) => (
              <li key={event.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                <p className="text-xs text-gray-500">{formatDate(event.startDate)}</p>
                <p className="text-sm font-medium text-white">{event.title}</p>
                {event.location && <p className="text-xs text-gray-500">{event.location}</p>}
              </li>
            ))}
          </ul>
        </div>

        {/* Schedule */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-blue-400">
            <User className="h-4 w-4" />
            Member Schedule
          </div>
          <ul className="mt-4 space-y-3">
            {mySchedule.length === 0 && (
              <li className="text-sm text-gray-500">No schedule items.</li>
            )}
            {mySchedule.map((item) => (
              <li key={item.id} className="border-b border-white/5 pb-3 last:border-0 last:pb-0">
                <p className="text-xs text-gray-500">{formatDate(item.startDate)}</p>
                <p className="text-sm font-medium text-white">{item.title}</p>
                {item.location && <p className="text-xs text-gray-500">{item.location}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
