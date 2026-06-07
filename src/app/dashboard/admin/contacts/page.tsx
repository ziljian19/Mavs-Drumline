import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Contact Inbox" };

export default async function ContactsPage() {
  const submissions = await prisma.contactSubmission.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-4xl text-white">CONTACT INBOX</h1>
      <p className="mt-1 text-gray-400">{submissions.filter(s => !s.read).length} unread messages.</p>

      <div className="mt-8 space-y-4">
        {submissions.length === 0 && (
          <p className="text-gray-500">No messages yet.</p>
        )}
        {submissions.map((s) => (
          <div
            key={s.id}
            className={`rounded-xl border p-6 ${s.read ? "border-white/5 bg-white/[0.02]" : "border-blue-500/30 bg-blue-950/20"}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-white">{s.name}</p>
                <p className="text-sm text-gray-400">{s.email}{s.phone ? ` · ${s.phone}` : ""}</p>
              </div>
              <p className="text-xs text-gray-500 shrink-0">{formatDate(s.createdAt)}</p>
            </div>
            <p className="mt-3 text-sm text-gray-300 whitespace-pre-wrap">{s.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
