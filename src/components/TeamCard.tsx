import type { TeamCardProps } from "../types";

export function TeamCard({ member, showBio = true }: TeamCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      <div className="overflow-hidden">
        <img
          src={member.image}
          alt={`${member.name} — ${member.role}`}
          className="h-60 w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="mb-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {member.role}
        </span>
        <h3 className="mb-1 text-lg font-bold text-zinc-900 dark:text-white">{member.name}</h3>
        <p className="mb-3 text-xs text-zinc-500 dark:text-zinc-400">
          {member.qualifications} · {member.experience}
        </p>
        {showBio && (
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{member.bio}</p>
        )}
      </div>
    </article>
  );
}
