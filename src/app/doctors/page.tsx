"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import DoctorCard from "@/components/doctors/DoctorCard";
import DoctorFilterBar from "@/components/doctors/DoctorFilterBar";
import { EmptyState } from "@/components/ui";
import { DOCTORS, SPECIALTIES } from "@/lib/data";

export default function DoctorsPage() {
  const [search, setSearch]   = useState("");
  const [specialty, setSpec]  = useState("All");
  const [availOnly, setAvail] = useState(false);

  const filtered = DOCTORS.filter((d) => {
    const q = search.toLowerCase();
    const matchQ  = !q || d.name.toLowerCase().includes(q) || d.specialty.toLowerCase().includes(q) || d.hospital.toLowerCase().includes(q);
    const matchSp = specialty === "All" || d.specialty === specialty;
    const matchAv = !availOnly || d.available;
    return matchQ && matchSp && matchAv;
  });

  return (
    <DashboardLayout title="Find a Doctor">
      <div className="page-content">
        {/* Page Header */}
        <div className="anim-fade-up" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 26, fontWeight: 900, letterSpacing: "-.02em", marginBottom: 4 }}>Find a Doctor</h2>
          <p style={{ color: "var(--text-3)", fontSize: 14 }}>Book appointments with top healthcare professionals</p>
        </div>

        {/* Filters */}
        <DoctorFilterBar
          search={search} onSearch={setSearch}
          specialty={specialty} onSpecialty={setSpec}
          availOnly={availOnly} onAvailOnly={setAvail}
          totalCount={filtered.length}
          specialties={SPECIALTIES}
        />

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="doctor-grid">
            {filtered.map((doc, i) => (
              <DoctorCard key={doc.id} doctor={doc} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState icon="🔍" title="No doctors found" description="Try adjusting your search filters" />
        )}
      </div>
    </DashboardLayout>
  );
}
