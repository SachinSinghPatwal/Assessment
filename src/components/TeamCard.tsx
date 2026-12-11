import type { Physiotherapist } from "../data/clinicData";

interface TeamCardProps {
  member: Physiotherapist;
  showBio?: boolean;
}

export function TeamCard({ member, showBio = true }: TeamCardProps) {
  return (
    <article className="card team-card">
      <img
        src={member.image}
        alt={`${member.name} — ${member.role}`}
        className="team-image"
        loading="lazy"
      />
      <div className="team-body">
        <span className="team-role">{member.role}</span>
        <h3 style={{ fontSize: "1.15rem", marginBottom: "0.3rem" }}>{member.name}</h3>
        <p className="team-meta">
          {member.qualifications} · {member.experience}
        </p>
        {showBio && (
          <p style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>{member.bio}</p>
        )}
      </div>
    </article>
  );
}
