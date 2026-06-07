"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  organization: z.string().optional(),
  eventName: z.string().min(2, "Event name required"),
  eventDate: z.string().min(1, "Date required"),
  eventLocation: z.string().optional(),
  groupSize: z.coerce.number().positive().optional(),
  message: z.string().max(2000).optional(),
});

type FormData = z.infer<typeof schema>;

export function BookingForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-8">
        <p className="text-2xl font-semibold text-white">Request received!</p>
        <p className="mt-2 text-gray-400">We&apos;ll follow up within 48 hours to confirm availability.</p>
      </div>
    );
  }

  const field = (label: string, required = false) => (
    <label className="block text-sm font-medium text-gray-300 mb-1">
      {label}{required && " *"}
    </label>
  );

  const inputClass = "w-full rounded-md border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          {field("Your Name", true)}
          <input {...register("name")} className={inputClass} placeholder="Full name" />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
        </div>
        <div>
          {field("Email", true)}
          <input {...register("email")} type="email" className={inputClass} placeholder="you@example.com" />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          {field("Phone")}
          <input {...register("phone")} type="tel" className={inputClass} placeholder="(555) 000-0000" />
        </div>
        <div>
          {field("Organization")}
          <input {...register("organization")} className={inputClass} placeholder="Company or org" />
        </div>
      </div>

      <div>
        {field("Event Name", true)}
        <input {...register("eventName")} className={inputClass} placeholder="e.g. Corporate Gala" />
        {errors.eventName && <p className="mt-1 text-xs text-red-400">{errors.eventName.message}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          {field("Event Date", true)}
          <input {...register("eventDate")} type="date" className={inputClass} />
          {errors.eventDate && <p className="mt-1 text-xs text-red-400">{errors.eventDate.message}</p>}
        </div>
        <div>
          {field("Expected Attendance")}
          <input {...register("groupSize")} type="number" className={inputClass} placeholder="e.g. 500" />
        </div>
      </div>

      <div>
        {field("Event Location")}
        <input {...register("eventLocation")} className={inputClass} placeholder="Venue or address" />
      </div>

      <div>
        {field("Additional Notes")}
        <textarea {...register("message")} rows={4} className={`${inputClass} resize-none`} placeholder="Any other details..." />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400">Something went wrong. Please try again.</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-md bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
      >
        {status === "loading" ? "Submitting..." : "Submit Booking Request"}
      </button>
    </form>
  );
}
