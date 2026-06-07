import Link from "next/link";
import { Drum } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gray-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2 font-display text-xl text-white">
              <Drum className="h-5 w-5 text-blue-400" />
              MAVS DRUMLINE
            </Link>
            <p className="mt-3 text-sm text-gray-400">
              The official drumline of the Dallas Mavericks. Founded in 2003, delivering live percussion, energy, and entertainment to Mavs games and events.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400">Navigation</h3>
            <ul className="mt-4 space-y-2">
              {[
                { href: "/about", label: "About" },
                { href: "/roster", label: "Roster" },
                { href: "/events", label: "Events" },
                { href: "/blog", label: "Blog" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400">Get in Touch</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/contact" className="text-sm text-gray-400 hover:text-white">Contact Us</Link>
              </li>
              <li>
                <Link href="/booking" className="text-sm text-gray-400 hover:text-white">Book Us</Link>
              </li>
              <li>
                <Link href="/login" className="text-sm text-gray-400 hover:text-white">Member Login</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Mavs Drumline. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
