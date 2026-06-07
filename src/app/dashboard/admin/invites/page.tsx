import { prisma } from "@/lib/prisma";
import { InviteForm } from "@/components/dashboard/invite-form";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Invites" };

export default async function InvitesPage() {
  const invites = await prisma.invite.findMany({
    orderBy: { createdAt: "desc" },
    include: { invitedBy: { select: { name: true } } },
  });

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-4xl text-white">INVITES</h1>
      <p className="mt-1 text-gray-400">Send roster invitations to new members.</p>

      <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Send Invite</h2>
        <InviteForm />
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-white mb-4">Sent Invites</h2>
        <div className="rounded-xl border border-white/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="border-b border-white/10 bg-white/5">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-400">Email</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-400">Role</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-400">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-gray-400">Sent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {invites.map((invite) => (
                <tr key={invite.id} className="bg-white/[0.02]">
                  <td className="px-4 py-3 text-white">{invite.email}</td>
                  <td className="px-4 py-3 text-gray-400">{invite.role}</td>
                  <td className="px-4 py-3">
                    {invite.acceptedAt ? (
                      <span className="text-green-400">Accepted</span>
                    ) : new Date() > invite.expiresAt ? (
                      <span className="text-red-400">Expired</span>
                    ) : (
                      <span className="text-yellow-400">Pending</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-gray-400">{formatDate(invite.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
