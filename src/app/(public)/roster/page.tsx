import { prisma } from "@/lib/prisma";

export const metadata = { title: "Roster" };

export default async function RosterPage() {
  const members = await prisma.rosterMember.findMany({
    where: { active: true },
    orderBy: [{ section: "asc" }, { order: "asc" }, { name: "asc" }],
  });

  const sections = [...new Set(members.map((m) => m.section ?? "Other"))] as string[];

  return (
    <div className="pt-24 pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">The Team</p>
          <h1 className="mt-3 font-display text-6xl text-white">OUR ROSTER</h1>
          <p className="mt-4 text-gray-400">Meet the members who make up the Mavs Drumline.</p>
        </div>

        <div className="mt-16 space-y-12">
          {sections.map((section: string) => (
            <div key={section}>
              <h2 className="font-display text-3xl text-blue-400 mb-6">{section.toUpperCase()}</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {members
                  .filter((m) => (m.section ?? "Other") === section)
                  .map((member) => (
                    <div
                      key={member.id}
                      className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
                    >
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          className="mx-auto h-20 w-20 rounded-full object-cover"
                        />
                      ) : (
                        <div className="mx-auto h-20 w-20 rounded-full bg-blue-900/40 flex items-center justify-center text-blue-300 text-2xl font-bold">
                          {member.name[0]}
                        </div>
                      )}
                      <p className="mt-3 font-semibold text-white text-sm">{member.name}</p>
                      <p className="text-xs text-gray-400">{member.instrument}</p>
                      {member.year && <p className="text-xs text-gray-600">Since {member.year}</p>}
                    </div>
                  ))}
              </div>
            </div>
          ))}

          {members.length === 0 && (
            <p className="text-center text-gray-500">Roster coming soon.</p>
          )}
        </div>
      </div>
    </div>
  );
}
