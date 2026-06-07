import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Booking Requests" };

export default async function BookingsPage() {
  const bookings = await prisma.bookingSubmission.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-4xl text-white">BOOKING REQUESTS</h1>
      <p className="mt-1 text-gray-400">{bookings.filter(b => !b.read).length} unread requests.</p>

      <div className="mt-8 space-y-4">
        {bookings.length === 0 && <p className="text-gray-500">No booking requests yet.</p>}
        {bookings.map((b) => (
          <div
            key={b.id}
            className={`rounded-xl border p-6 ${b.read ? "border-white/5 bg-white/[0.02]" : "border-blue-500/30 bg-blue-950/20"}`}
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="font-semibold text-white">{b.eventName}</p>
                <p className="text-sm text-gray-400">
                  {b.name} · {b.email}{b.phone ? ` · ${b.phone}` : ""}
                  {b.organization ? ` · ${b.organization}` : ""}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-medium text-blue-300">{formatDate(b.eventDate)}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  b.status === "confirmed" ? "bg-green-900/40 text-green-300" :
                  b.status === "rejected" ? "bg-red-900/40 text-red-300" :
                  "bg-yellow-900/40 text-yellow-300"
                }`}>
                  {b.status}
                </span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-500">
              {b.eventLocation && <span>📍 {b.eventLocation}</span>}
              {b.groupSize && <span>👥 {b.groupSize} attendees</span>}
            </div>
            {b.message && <p className="mt-3 text-sm text-gray-300">{b.message}</p>}
            <p className="mt-3 text-xs text-gray-600">Received {formatDate(b.createdAt)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
