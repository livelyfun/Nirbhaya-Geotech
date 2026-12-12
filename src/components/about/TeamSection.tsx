import { MediaImage } from "@/components/ui/MediaImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TeamMember } from "@/types/cms";

function getInitials(name: string) {
  return name
    .replace(/^(Er|Ar|Dr|Mr|Ms|Mrs)\.?\s+/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function TeamPortrait({
  member,
  index,
}: {
  member: TeamMember;
  index: number;
}) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0A0A0A]">
      {member.image ? (
        <MediaImage
          asset={member.image}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-center"
        />
      ) : (
        /* Monogram fallback until the portrait file is supplied */
        <div className="logo-facets relative flex h-full w-full flex-col justify-end p-5">
          <span className="font-display text-6xl font-semibold tracking-[0.04em] text-white/90">
            {getInitials(member.name)}
          </span>
          <span className="mt-3 font-mono text-[11px] tracking-[0.08em] text-[#8E8E8E]">
            {member.experienceYears}+ Yrs
          </span>
        </div>
      )}

      <span className="absolute left-0 top-0 bg-[#0A0A0A]/85 px-2.5 py-1 font-mono text-[11px] tracking-[0.08em] text-white backdrop-blur-xs">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

export function TeamSection({ members }: { members: TeamMember[] }) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Our Team"
            title="The People Behind the Practice"
            description="Engineers, geotechnical specialists and architects who carry each project from the first site visit to handover — with one shared set of drawings."
          />
          <p className="font-mono text-xs text-[#666666] shrink-0">
            {String(members.length).padStart(2, "0")} Core Members
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {members.map((member, index) => (
            <article key={member.id} className="group flex flex-col">
              <div className="border-b-2 border-[#0A0A0A]">
                <TeamPortrait member={member} index={index} />
              </div>

              <div className="flex flex-1 flex-col pt-5">
                <h3 className="font-sans text-lg font-semibold tracking-[-0.01em] leading-snug text-[#0A0A0A]">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#CC0000]">
                  {member.role}
                </p>

                <blockquote className="mt-4 border-l-2 border-[#E10600] pl-3 text-sm italic leading-relaxed text-[#383838]">
                  &ldquo;{member.motto}&rdquo;
                </blockquote>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#383838]">
                  {member.bio}
                </p>

                <div className="mt-5 space-y-1.5 border-t border-[#E0E0E0] pt-3.5">
                  <p className="font-mono text-[11px] leading-relaxed text-[#666666]">
                    {member.credentials}
                  </p>
                  <p className="text-xs text-[#0A0A0A]">
                    <span className="text-[#666666]">Focus: </span>
                    {member.specialization}
                  </p>
                  <p className="font-mono text-[11px] text-[#666666]">
                    {member.experienceYears}+ years in practice
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
