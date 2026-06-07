"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
type User = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  phone: string | null;
  instrument: string | null;
  bio: string | null;
  joinedYear: number | null;
};

const schema = z.object({
  name: z.string().min(2, "Name required"),
  phone: z.string().optional(),
  instrument: z.string().optional(),
  bio: z.string().max(500).optional(),
  joinedYear: z.number().int().min(2000).max(new Date().getFullYear()).optional(),
});

type FormData = z.infer<typeof schema>;

export function ProfileForm({ user }: { user: User | null }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: user?.name ?? "",
      phone: user?.phone ?? "",
      instrument: user?.instrument ?? "",
      bio: user?.bio ?? "",
      joinedYear: user?.joinedYear ?? undefined,
    },
  });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
    }
  };

  const inputClass = "w-full rounded-md border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {user?.image && (
        <div className="flex items-center gap-3 mb-2">
          <img src={user.image} alt="" className="h-12 w-12 rounded-full" />
          <div>
            <p className="text-sm text-gray-400">{user.email}</p>
            <p className="text-xs text-gray-600">Profile photo synced from Google</p>
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Display Name *</label>
        <input {...register("name")} className={inputClass} />
        {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Phone</label>
        <input {...register("phone")} type="tel" className={inputClass} placeholder="(555) 000-0000" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Instrument / Section</label>
        <input {...register("instrument")} className={inputClass} placeholder="e.g. Snare, Bass 3, Cymbals" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Year Joined</label>
        <input {...register("joinedYear")} type="number" className={inputClass} placeholder="2020" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Bio</label>
        <textarea {...register("bio")} rows={4} className={`${inputClass} resize-none`} placeholder="A short bio..." />
      </div>

      {status === "error" && <p className="text-sm text-red-400">Something went wrong. Try again.</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-md bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
      >
        {status === "loading" ? "Saving..." : status === "success" ? "Saved!" : "Save Changes"}
      </button>
    </form>
  );
}
