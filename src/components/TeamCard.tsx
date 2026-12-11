import { UserCheck } from "lucide-react";
import type { TeamCardProps } from "../types";
import { CardSpotlight } from "./ui/CardSpotlight";

export function TeamCard({ member, showBio = true }: TeamCardProps) {
  return (
    <CardSpotlight className="flex h-full flex-col items-center text-center">
      <span className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-400">
        <UserCheck size={24} />
      </span>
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
    </CardSpotlight>
  );
}
