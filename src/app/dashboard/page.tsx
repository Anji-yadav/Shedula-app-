"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { StatCard, Avatar, Chip, SectionTitle } from "@/components/ui";
import { DASHBOARD_STATS, RECENT_APPOINTMENTS } from "@/lib/data";

const STATUS_STYLE: Record<string, { c: string; bg: string }> = {
  Confirmed:    { c: "var(--green)",  bg: "var(--green-bg)" },
  Pending:      { c: "var(--yellow)", bg: "#fef8ec" },
  "In Progress":{ c: "var(--teal)",   bg: "var(--teal-light)" },
};

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();

  return (
    <DashboardLayout title="Dashboard">
      <div className="page-content">
        {/* Greeting */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28, flexWrap: "wrap", gap: 12 }}>
          <div className="anim-fade-up">
            <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 4 }}>Good morning 👋</p>
            <h1 style={{ fontSize: 30, fontWeight: 900, letterSpacing: "-.03em" }}>
              Hello, <span style={{ color: "var(--teal)" }}>{user?.name?.split(" ")[0]}</span>
            </h1>
          </div>
          <div style={{ display: "flex", gap: 10 }} className="anim-fade-up d2">
            <button style={{
              padding: "10px 18px", border: "1.5px solid var(--border-2)", borderRadius: "var(--radius-pill)",
              fontSize: 13, fontWeight: 700, color: "var(--text-2)", background: "var(--surface)", cursor: "pointer",
            }}>📥 Export</button>
            <button className="btn-teal" style={{ padding: "10px 18px", fontSize: 13 }} onClick={() => router.push("/doctors")}>
              + New Appointment
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{ marginBottom: 28 }}>
          {DASHBOARD_STATS.map((s, i) => (
            <StatCard key={s.label} {...s} delay={i * 0.05} />
          ))}
        </div>

        {/* Main Grid */}
        <div className="booking-layout" style={{ alignItems: "start" }}>
          {/* Appointments Table */}
          <div className="anim-fade-up d3" style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", overflow: "hidden" }}>
            <div style={{ padding: "18px 22px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ fontSize: 16, fontWeight: 800 }}>Today's Appointments</h3>
              <span style={{ fontSize: 12, color: "var(--teal)", fontWeight: 700, cursor: "pointer" }}>View all →</span>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "var(--bg)" }}>
                    {["Patient", "Doctor", "Time", "Type", "Status"].map((h) => (
                      <th key={h} style={{ padding: "10px 18px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".06em", whiteSpace: "nowrap" }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {RECENT_APPOINTMENTS.map((a, i) => {
                    const ss = STATUS_STYLE[a.status] || {};
                    return (
                      <tr key={i} style={{ borderTop: "1px solid var(--border)", cursor: "pointer", transition: "background .12s" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--bg)")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                      >
                        <td style={{ padding: "13px 18px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <Avatar name={a.patient} size={32} />
                            <span style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap" }}>{a.patient}</span>
                          </div>
                        </td>
                        <td style={{ padding: "13px 18px", fontSize: 13, color: "var(--text-2)", whiteSpace: "nowrap" }}>{a.doctor}</td>
                        <td style={{ padding: "13px 18px", fontSize: 13, fontWeight: 700, color: "var(--teal)", whiteSpace: "nowrap" }}>{a.time}</td>
                        <td style={{ padding: "13px 18px", fontSize: 13, color: "var(--text-2)", whiteSpace: "nowrap" }}>{a.type}</td>
                        <td style={{ padding: "13px 18px" }}>
                          <Chip color={ss.c} bg={ss.bg}>{a.status}</Chip>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Quick Actions */}
            <div className="anim-fade-up d4" style={{ background: "var(--surface)", borderRadius: "var(--radius)", border: "1px solid var(--border)", padding: "18px" }}>
              <SectionTitle>Quick Actions</SectionTitle>
              {[
                { icon: "📋", label: "New Appointment",  href: "/doctors" },
                { icon: "🔍", label: "Find a Doctor",    href: "/doctors" },
                { icon: "📁", label: "Medical Records",  href: "/records" },
              ].map((a) => (
                <button
                  key={a.label}
                  onClick={() => router.push(a.href)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                    borderRadius: "var(--radius-sm)", border: "1px solid var(--border)",
                    background: "var(--bg)", fontSize: 13, fontWeight: 600, color: "var(--text)",
                    width: "100%", marginBottom: 8, fontFamily: "var(--font)", cursor: "pointer", transition: "all .15s",
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--teal)"; (e.currentTarget as HTMLElement).style.background = "var(--teal-light)"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.background = "var(--bg)"; }}
                >
                  <span style={{ fontSize: 16 }}>{a.icon}</span>{a.label}
                </button>
              ))}
            </div>

            {/* Live Availability CTA */}
            <div className="anim-fade-up d5" style={{
              background: "linear-gradient(135deg, var(--teal-deeper), var(--teal))",
              borderRadius: "var(--radius)", padding: "22px", color: "#fff",
            }}>
              <p style={{ fontSize: 11, opacity: 0.75, letterSpacing: ".1em", textTransform: "uppercase", fontWeight: 700, marginBottom: 6 }}>
                Live Availability
              </p>
              <p style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-.03em", marginBottom: 4 }}>24 Doctors</p>
              <p style={{ fontSize: 13, opacity: 0.85, marginBottom: 18 }}>available right now</p>
              <button
                onClick={() => router.push("/doctors")}
                style={{
                  padding: "9px 20px", background: "rgba(255,255,255,.2)",
                  border: "1px solid rgba(255,255,255,.3)", borderRadius: "var(--radius-pill)",
                  color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font)",
                }}
              >
                Browse Doctors →
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
