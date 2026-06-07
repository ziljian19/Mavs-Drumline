import { prisma } from "@/lib/prisma";
import { Users, BookOpen, Mail, Calendar } from "lucide-react";
import Link from "next/link";

export const metadata = { title: "Admin" };

export default async function AdminPage() {
  const [memberCount, bookingCount, contactCount, pendingInvites] = await Promise.all([
    prisma.user.count(),
    prisma.bookingSubmission.count({ where: { read: false } }),
    prisma.contactSubmission.count({ where: { read: false } }),
    prisma.invite.count({ where: { acceptedAt: null } }),
  ]);

  const stats = [
    { label: "Total Members", value: memberCount, href: "/dashboard/admin/members", icon: Users },
    { label: "Unread Bookings", value: bookingCount, href: "/dashboard/admin/bookings", icon: BookOpen },
    { label: "Unread Messages", value: contactCount, href: "/dashboard/admin/contacts", icon: Mail },
    { label: "Pending Invites", value: pendingInvites, href: "/dashboard/admin/invites", icon: Calendar },
  ];

  return (
    <div>
      <h1 className="font-display text-4xl text-white">ADMIN DASHBOARD</h1>
      <p className="mt-1 text-gray-400">Site management overview.</p>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group rounded-xl border border-white/10 bg-white/5 p-6 transition hover:border-blue-500/40 hover:bg-white/10"
          >
            <stat.icon className="h-6 w-6 text-blue-400" />
            <p className="mt-3 font-display text-4xl text-white">{stat.value}</p>
            <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
