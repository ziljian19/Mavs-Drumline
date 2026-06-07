"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Calendar,
  User,
  Users,
  Mail,
  BookOpen,
  LogOut,
  Drum,
  Newspaper,
  Shield,
} from "lucide-react";

type NavUser = {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  role: string;
};

const memberLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/schedule", label: "Schedule", icon: Calendar },
  { href: "/dashboard/profile", label: "My Profile", icon: User },
];

const adminLinks = [
  { href: "/dashboard/admin", label: "Admin Home", icon: Shield },
  { href: "/dashboard/admin/members", label: "Members", icon: Users },
  { href: "/dashboard/admin/invites", label: "Invites", icon: Mail },
  { href: "/dashboard/admin/events", label: "Events", icon: Calendar },
  { href: "/dashboard/admin/blog", label: "Blog", icon: Newspaper },
  { href: "/dashboard/admin/bookings", label: "Bookings", icon: BookOpen },
  { href: "/dashboard/admin/contacts", label: "Contact Inbox", icon: Mail },
];

export function DashboardNav({ user }: { user: NavUser }) {
  const pathname = usePathname();
  const isAdmin = user.role === "ADMIN";

  return (
    <aside className="hidden w-64 flex-shrink-0 flex-col border-r border-white/10 bg-gray-900 lg:flex">
      <div className="flex h-16 items-center gap-2 border-b border-white/10 px-6">
        <Drum className="h-5 w-5 text-blue-400" />
        <span className="font-display text-lg text-white">MAVS DRUMLINE</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-4">
        <p className="px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gray-500">
          Member
        </p>
        {memberLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition",
              pathname === link.href
                ? "bg-blue-600/20 text-blue-300"
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            )}
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </Link>
        ))}

        {isAdmin && (
          <>
            <p className="mt-4 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gray-500">
              Admin
            </p>
            {adminLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition",
                  pathname.startsWith(link.href) && link.href !== "/dashboard"
                    ? "bg-blue-600/20 text-blue-300"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
          </>
        )}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-2 flex items-center gap-3 px-3 py-2">
          {user.image && (
            <img src={user.image} alt={user.name ?? ""} className="h-7 w-7 rounded-full" />
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">{user.name}</p>
            <p className="truncate text-xs text-gray-500">{user.role}</p>
          </div>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
