import { BookingForm } from "@/components/forms/booking-form";

export const metadata = { title: "Book Us" };

export default function BookingPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Hire Us</p>
          <h1 className="mt-3 font-display text-5xl text-white">BOOK THE DRUMLINE</h1>
          <p className="mt-4 text-gray-400">
            Interested in bringing the Mavs Drumline to your event? Fill out the form below and we&apos;ll follow up within 48 hours to discuss availability and details.
          </p>
        </div>
        <div className="mt-12 rounded-xl border border-white/10 bg-white/5 p-8">
          <BookingForm />
        </div>
      </div>
    </div>
  );
}
