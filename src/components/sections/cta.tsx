import Link from "next/link";

export function CtaSection() {
  return (
    <section className="py-24 bg-blue-600">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-6xl text-white lg:text-7xl">
          READY TO BRING THE NOISE?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-blue-100">
          The Mavs Drumline sets the tone, drives the excitement, and promises
          you won&apos;t forget what it&apos;s like to be a Dallas Mavericks fan.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/booking"
            className="rounded-md bg-white px-8 py-3 text-base font-semibold text-blue-600 shadow transition hover:bg-blue-50"
          >
            Book Now
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-white/40 px-8 py-3 text-base font-semibold text-white transition hover:bg-white/10"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
