"use client";

interface FilterBarProps {
  search: string;
  onSearch: (v: string) => void;
  specialty: string;
  onSpecialty: (v: string) => void;
  availOnly: boolean;
  onAvailOnly: (v: boolean) => void;
  totalCount: number;
  specialties: string[];
}

export default function DoctorFilterBar({
  search, onSearch, specialty, onSpecialty,
  availOnly, onAvailOnly, totalCount, specialties,
}: FilterBarProps) {
  return (
    <div className="anim-fade-up d2" style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 24, alignItems: "center" }}>
      {/* Search */}
      <div style={{
        flex: 1, minWidth: 200, display: "flex", alignItems: "center", gap: 10,
        background: "var(--surface)", border: "1.5px solid var(--border-2)",
        borderRadius: "var(--radius-pill)", padding: "10px 16px",
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="2.2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search doctor, specialty, hospital…"
          style={{ flex: 1, fontSize: 14, background: "transparent", color: "var(--text)" }}
        />
      </div>

      {/* Specialty */}
      <select
        value={specialty}
        onChange={(e) => onSpecialty(e.target.value)}
        style={{
          padding: "10px 14px", borderRadius: "var(--radius-pill)",
          border: "1.5px solid var(--border-2)", background: "var(--surface)",
          fontSize: 13, fontWeight: 600, color: "var(--text)", fontFamily: "var(--font)", cursor: "pointer",
        }}
      >
        {specialties.map((s) => <option key={s}>{s}</option>)}
      </select>

      {/* Available toggle */}
      <button
        onClick={() => onAvailOnly(!availOnly)}
        style={{
          padding: "10px 16px", borderRadius: "var(--radius-pill)",
          border: `1.5px solid ${availOnly ? "var(--teal)" : "var(--border-2)"}`,
          background: availOnly ? "var(--teal-light)" : "var(--surface)",
          color: availOnly ? "var(--teal)" : "var(--text-2)",
          fontSize: 13, fontWeight: 700, cursor: "pointer",
          fontFamily: "var(--font)", transition: "all .18s",
        }}
      >
        {availOnly ? "✓ " : ""}Available Only
      </button>

      <span style={{ fontSize: 13, color: "var(--text-3)", fontWeight: 600 }}>
        {totalCount} doctor{totalCount !== 1 ? "s" : ""}
      </span>
    </div>
  );
}
