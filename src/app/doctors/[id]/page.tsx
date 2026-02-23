"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { StarRating, Chip, Divider } from "@/components/ui";
import { DOCTORS } from "@/lib/data";

export default function DoctorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const doctor = DOCTORS.find((d) => d.id === parseInt(id));

  if (!doctor) {
    return (
      <DashboardLayout title="Doctor Not Found">
        <div className="page-content" style={{ textAlign: "center", paddingTop: 80 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>😕</div>
          <p style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Doctor not found</p>
          <Link href="/doctors" style={{ color: "var(--teal)", fontWeight: 700 }}>← Back to Doctors</Link>
        </div>
      </DashboardLayout>
    );
  }

  const stats = [
    { icon: "👥", val: doctor.patients, label: "patients" },
    { icon: "📈", val: `${doctor.exp}+`, label: "yrs exp." },
    { icon: "⭐", val: doctor.rating.toString(), label: "rating" },
    { icon: "💬", val: doctor.reviews.toLocaleString(), label: "reviews" },
  ];

  return (
    <DashboardLayout title="Doctor Profile">
      <div className="page-content">
        {/* Breadcrumb */}
        <Link href="/doctors" className="anim-slide-l" style={{
          display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13,
          color: "var(--text-3)", marginBottom: 20, fontWeight: 600, textDecoration: "none",
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to Doctors
        </Link>

        <div className="booking-layout">
          {/* Left — Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Hero Card */}
            <div className="anim-fade-up" style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: "24px", boxShadow: "var(--shadow)" }}>
              <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap" }}>
                <div style={{ width: 88, height: 88, borderRadius: 20, background: doctor.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44, flexShrink: 0 }}>
                  {doctor.emoji}
                </div>
                <div style={{ flex: 1 }}>
                  <h1 style={{ fontSize: 24, fontWeight: 900, marginBottom: 4 }}>{doctor.name}</h1>
                  <p style={{ fontSize: 14, color: "var(--text-2)", marginBottom: 4 }}>{doctor.specialty}</p>
                  <p style={{ fontSize: 13, color: "var(--teal-deeper)", fontWeight: 700, marginBottom: 8 }}>{doctor.qual}</p>
                  <StarRating rating={doctor.rating} />
                  <span style={{ fontSize: 12, color: "var(--text-3)", marginLeft: 8 }}>({doctor.reviews.toLocaleString()} reviews)</span>
                </div>
                <Chip color={doctor.available ? "var(--green)" : "var(--text-3)"} bg={doctor.available ? "var(--green-bg)" : "var(--bg-2)"}>
                  {doctor.available ? "✓ Available Today" : "Unavailable"}
                </Chip>
              </div>

              {/* Stats Row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", border: "1px solid var(--border)", borderRadius: "var(--radius-sm)", overflow: "hidden" }}>
                {stats.map((s, i) => (
                  <div key={i} style={{
                    display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 8px",
                    borderRight: i < 3 ? "1px solid var(--border)" : "none", background: "var(--bg)",
                  }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--surface)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginBottom: 8 }}>
                      {s.icon}
                    </div>
                    <p style={{ fontSize: 16, fontWeight: 900 }}>{s.val}</p>
                    <p style={{ fontSize: 11, color: "var(--text-3)", textAlign: "center" }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* About */}
            <div className="anim-fade-up d2" style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: "22px" }}>
              <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 12 }}>About Doctor</h3>
              <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.8 }}>{doctor.about}</p>
            </div>

            {/* Service & Specialization */}
            <div className="anim-fade-up d3" style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: "22px" }}>
              <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 14 }}>Service & Specialization</h3>
              {[
                { l: "Service", v: doctor.service },
                { l: "Specialization", v: doctor.specialization },
                { l: "Hospital", v: doctor.hospital },
              ].map((r) => (
                <div key={r.l} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontSize: 13, color: "var(--text-3)", fontWeight: 600 }}>{r.l}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text)" }}>{r.v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Booking */}
          <div className="anim-fade-up d2" style={{
            background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)",
            padding: "24px", height: "fit-content", position: "sticky", top: "88px",
          }}>
            <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>Book Appointment</h3>
            <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 20 }}>Pick an available time slot</p>

            <div style={{ padding: "14px", background: "var(--bg)", borderRadius: "var(--radius-sm)", marginBottom: 20 }}>
              <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 2 }}>Availability</p>
              <p style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>{doctor.consulting}</p>
              <p style={{ fontSize: 13, color: "var(--teal)", fontWeight: 600 }}>{doctor.consultTime}</p>
            </div>

            {doctor.available ? (
              <button
                className="btn-teal"
                style={{ width: "100%", padding: "15px", fontSize: 15 }}
                onClick={() => router.push(`/doctors/${doctor.id}/book`)}
              >
                Book Appointment →
              </button>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0", color: "var(--text-3)" }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🚫</div>
                <p style={{ fontSize: 13 }}>No slots available today</p>
              </div>
            )}

            <Divider my={18} />
            <p style={{ fontSize: 12, color: "var(--text-3)", textAlign: "center" }}>
              Consultation fee: <strong style={{ color: "var(--text)", fontSize: 14 }}>₹ 500</strong>
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
