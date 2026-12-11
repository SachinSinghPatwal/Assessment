import type { Physiotherapist } from "../data/clinicData";

interface TeamCardProps {
  member: Physiotherapist;
  showBio?: boolean;
}

export function TeamCard({ member, showBio = true }: TeamCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <img
        src={member.image}
        alt={`${member.name} — ${member.role}`}
        className="h-64 w-full object-cover object-top"
        loading="lazy"
      />
      <div className="flex flex-1 flex-col p-6">
        <span className="mb-1 text-xs font-semibold text-teal-700 dark:text-teal-400">
          {member.role}
        </span>
        <h3 className="mb-1 text-lg font-bold text-slate-900 dark:text-white">{member.name}</h3>
        <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
          {member.qualifications} · {member.experience}
        </p>
        {showBio && (
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{member.bio}</p>
        )}
      </div>
    </article>
  );
}
