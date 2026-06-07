import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ProfileForm } from "@/components/dashboard/profile-form";

export const metadata = { title: "My Profile" };

export default async function ProfilePage() {
  const session = await auth();
  const user = await prisma.user.findUnique({
    where: { id: session!.user.id },
  });

  return (
    <div className="max-w-xl">
      <h1 className="font-display text-4xl text-white">MY PROFILE</h1>
      <p className="mt-1 text-gray-400">Update your member information.</p>

      <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-6">
        <ProfileForm user={user} />
      </div>
    </div>
  );
}
