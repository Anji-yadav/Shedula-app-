"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Chip, Divider } from "@/components/ui";
import { DOCTORS, DAYS, SLOTS_MORNING, SLOTS_EVENING, DISABLED_SLOTS } from "@/lib/data";

export default function BookAppointmentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const doctor = DOCTORS.find((d) => d.id === parseInt(id));

  const [selDay,  setSelDay]  = useState(14);
  const [selSlot, setSelSlot] = useState<string | null>(null);
  const [booked,  setBooked]  = useState(false);

  if (!doctor) return null;

  if (booked) {
    return (
      <DashboardLayout title="Booking Confirmed">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", padding: 32, textAlign: "center" }}>
          <div style={{ fontSize: 80, marginBottom: 20, animation: "bounceIn .6s ease" }}>✅</div>
          <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8, letterSpacing: "-.03em" }}>Appointment Booked!</h2>
          <p style={{ fontSize: 14, color: "var(--text-2)", marginBottom: 6 }}>with <strong>{doctor.name}</strong></p>
          <p style={{ fontSize: 18, fontWeight: 800, color: "var(--teal)", marginBottom: 6 }}>{selSlot?.split("_")[0]}</p>
          <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 36 }}>July {selDay}, 2023</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <button className="btn-teal" style={{ padding: "13px 30px", fontSize: 15 }} onClick={() => router.push("/doctors")}>
              Back to Doctors
            </button>
            <button
              onClick={() => router.push("/appointments")}
              style={{ padding: "13px 30px", fontSize: 15, border: "1.5px solid var(--border-2)", borderRadius: "var(--radius-pill)", fontWeight: 700, fontFamily: "var(--font)", cursor: "pointer" }}
            >
              My Appointments
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Book Appointment">
      <div className="page-content">
        {/* Breadcrumb */}
        <Link
          href={`/doctors/${id}`}
          className="anim-slide-l"
          style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-3)", marginBottom: 20, fontWeight: 600, textDecoration: "none" }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to Doctor
        </Link>

        <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 24, letterSpacing: "-.02em" }}>Book Appointment</h2>

        {/* Doctor mini card */}
        <div className="anim-fade-up" style={{
          background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)",
          padding: "18px 22px", marginBottom: 24,
          display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap",
        }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ width: 60, height: 60, borderRadius: 16, background: doctor.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>
              {doctor.emoji}
            </div>
            <div>
              <h3 style={{ fontSize: 17, fontWeight: 900, marginBottom: 2 }}>{doctor.name}</h3>
              <p style={{ fontSize: 13, color: "var(--text-2)" }}>{doctor.specialty}</p>
              <span className="badge-teal" style={{ marginTop: 6, display: "inline-block" }}>{doctor.qual}</span>
            </div>
          </div>
          <Chip color="var(--green)" bg="var(--green-bg)">✓ Available Today</Chip>
        </div>

        {/* Main booking grid */}
        <div className="booking-layout" style={{ alignItems: "start" }}>
          {/* Left: Dates + Slots */}
          <div>
            {/* Date Picker */}
            <div className="anim-fade-up d2" style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: "22px", marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <h3 style={{ fontSize: 16, fontWeight: 800 }}>July, 2023</h3>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 4 }}>
                {DAYS.map((d) => (
                  <button
                    key={d.n}
                    onClick={() => setSelDay(d.n)}
                    style={{
                      display: "flex", flexDirection: "column", alignItems: "center", gap: 5,
                      padding: "12px 18px", borderRadius: "var(--radius-sm)", flexShrink: 0,
                      background: selDay === d.n ? "var(--teal)" : "var(--bg)",
                      color: selDay === d.n ? "#fff" : "var(--text-2)",
                      border: `1.5px solid ${selDay === d.n ? "var(--teal)" : "var(--border)"}`,
                      cursor: "pointer", fontFamily: "var(--font)", transition: "all .18s",
                    }}
                  >
                    <span style={{ fontSize: 20, fontWeight: 900 }}>{d.n}</span>
                    <span style={{ fontSize: 11, fontWeight: 700 }}>{d.d}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Morning Slots */}
            <div className="anim-fade-up d3" style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: "22px", marginBottom: 16 }}>
              <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 14, color: "var(--text-2)" }}>☀️ Morning Slots</h4>
              <div className="slot-grid">
                {SLOTS_MORNING.map((slot, i) => {
                  const disabled = DISABLED_SLOTS.has(slot);
                  const active = selSlot === slot;
                  return (
                    <button
                      key={i}
                      onClick={() => !disabled && setSelSlot(slot)}
                      style={{
                        padding: "11px 8px", borderRadius: "var(--radius-sm)", fontSize: 12,
                        fontWeight: 700, fontFamily: "var(--font)", cursor: disabled ? "default" : "pointer",
                        transition: "all .15s",
                        border: `1.5px solid ${active ? "var(--teal)" : disabled ? "var(--border)" : "var(--border-2)"}`,
                        background: active ? "var(--teal)" : disabled ? "var(--bg)" : "var(--surface)",
                        color: active ? "#fff" : disabled ? "var(--text-3)" : "var(--text-2)",
                        opacity: disabled ? 0.5 : 1,
                      }}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Evening Slots */}
            <div className="anim-fade-up d4" style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: "22px" }}>
              <h4 style={{ fontSize: 14, fontWeight: 800, marginBottom: 14, color: "var(--text-2)" }}>🌙 Evening Slots</h4>
              <div className="slot-grid">
                {SLOTS_EVENING.map((slot, i) => {
                  const key = `${slot}_e${i}`;
                  const active = selSlot === key;
                  return (
                    <button
                      key={i}
                      onClick={() => setSelSlot(key)}
                      style={{
                        padding: "11px 8px", borderRadius: "var(--radius-sm)", fontSize: 12,
                        fontWeight: 700, fontFamily: "var(--font)", cursor: "pointer", transition: "all .15s",
                        border: `1.5px solid ${active ? "var(--teal)" : "var(--border-2)"}`,
                        background: active ? "var(--teal)" : "var(--surface)",
                        color: active ? "#fff" : "var(--text-2)",
                      }}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div className="anim-fade-up d3" style={{
            background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)",
            padding: "24px", position: "sticky", top: "88px",
          }}>
            <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 18 }}>Appointment Summary</h3>

            {[
              { l: "Doctor",           v: doctor.name },
              { l: "Specialty",        v: doctor.specialty },
              { l: "Date",             v: `July ${selDay}, 2023` },
              { l: "Time Slot",        v: selSlot ? selSlot.split("_")[0] : "—" },
              { l: "Consultation Fee", v: "₹ 500" },
            ].map((r) => (
              <div key={r.l} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                <span style={{ fontSize: 13, color: "var(--text-3)", fontWeight: 600 }}>{r.l}</span>
                <span style={{
                  fontSize: 13, fontWeight: 700, maxWidth: 160, textAlign: "right",
                  color: r.l === "Time Slot" && selSlot ? "var(--teal)" : "var(--text)",
                }}>{r.v}</span>
              </div>
            ))}

            <button
              className="btn-teal"
              onClick={() => selSlot && setBooked(true)}
              disabled={!selSlot}
              style={{ width: "100%", padding: "15px", fontSize: 15, marginTop: 20 }}
            >
              {selSlot ? "Confirm Booking →" : "Select a time slot"}
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
