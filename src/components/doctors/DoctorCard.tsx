import Link from "next/link";
import { Doctor } from "@/types";
import { StarRating, Chip } from "@/components/ui";

interface DoctorCardProps {
  doctor: Doctor;
  index?: number;
}

export default function DoctorCard({ doctor, index = 0 }: DoctorCardProps) {
  const delay = (index % 4) * 0.06;

  return (
    <Link href={`/doctors/${doctor.id}`} style={{ textDecoration: "none" }}>
      <div
        className="card-hover anim-fade-up"
        style={{
          background: "var(--surface)", borderRadius: "var(--radius)",
          border: "1px solid var(--border)", padding: "20px",
          boxShadow: "var(--shadow-sm)", position: "relative",
          overflow: "hidden", cursor: "pointer", animationDelay: `${delay}s`,
        }}
      >
        {/* Top accent stripe */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 4,
          background: "var(--teal)", opacity: 0.6,
          borderRadius: "var(--radius) var(--radius) 0 0",
        }} />

        {/* Header */}
        <div style={{ display: "flex", gap: 14, marginBottom: 14, alignItems: "flex-start" }}>
          <div style={{
            width: 58, height: 58, borderRadius: 16, background: doctor.color,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 28, flexShrink: 0,
          }}>
            {doctor.emoji}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 15, fontWeight: 800, marginBottom: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {doctor.name}
            </p>
            <p style={{ fontSize: 12, color: "var(--teal-deeper)", fontWeight: 700, marginBottom: 6 }}>
              {doctor.specialty}
            </p>
            <StarRating rating={doctor.rating} size={12} />
          </div>
          <Chip
            color={doctor.available ? "var(--green)" : "var(--text-3)"}
            bg={doctor.available ? "var(--green-bg)" : "var(--bg-2)"}
          >
            {doctor.available ? "Open" : "Busy"}
          </Chip>
        </div>

        {/* Hospital */}
        <p style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 10, display: "flex", alignItems: "center", gap: 5 }}>
          <span>🏥</span>{doctor.hospital}
        </p>

        {/* Footer */}
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          paddingTop: 12, borderTop: "1px solid var(--border)",
        }}>
          <div style={{ display: "flex", gap: 6 }}>
            <span className="badge-grey">{doctor.exp} yrs</span>
            <span className="badge-grey">{doctor.patients} patients</span>
          </div>
          <div style={{
            width: 30, height: 30, borderRadius: "50%", background: "var(--teal-light)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
