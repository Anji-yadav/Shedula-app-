"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthPanelLeft from "@/components/auth/AuthPanelLeft";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", mobile: "", email: "", role: "patient" });
  const [loading, setLoading] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    router.push("/otp");
  };

  return (
    <div className="auth-grid">
      <AuthPanelLeft
        icon="🩺"
        title="Join Schedula"
        subtitle="Your health journey starts here. Connect with world-class doctors in minutes."
      />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px", background: "var(--surface)" }}>
        <div className="anim-fade-up" style={{ width: "100%", maxWidth: 420 }}>
          {/* Logo */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 36 }}>
            <div style={{ width: 140, height: 108, background: "var(--bg-2)", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", border: "1.5px solid var(--border)" }}>
              <span style={{ fontSize: 14, fontWeight: 800, color: "var(--text-3)" }}>Your Logo</span>
            </div>
          </div>

          <h2 style={{ fontSize: 26, fontWeight: 900, marginBottom: 6 }}>Create Account</h2>
          <p style={{ color: "var(--text-3)", fontSize: 14, marginBottom: 28 }}>
            Already have one?{" "}
            <Link href="/login" style={{ color: "var(--teal)", fontWeight: 700 }}>Sign in</Link>
          </p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-2)", display: "block", marginBottom: 6 }}>Full Name</label>
                <input className="input-field" value={form.name} onChange={set("name")} placeholder="Jane Doe" required />
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-2)", display: "block", marginBottom: 6 }}>Role</label>
                <select value={form.role} onChange={set("role")} className="input-field" style={{ cursor: "pointer" }}>
                  <option value="patient">Patient</option>
                  <option value="admin">Admin</option>
                  <option value="doctor">Doctor</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-2)", display: "block", marginBottom: 6 }}>Mobile Number</label>
              <input className="input-field" value={form.mobile} onChange={set("mobile")} placeholder="+91 Enter mobile number" required />
            </div>

            <div>
              <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-2)", display: "block", marginBottom: 6 }}>Email Address</label>
              <input className="input-field" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" required />
            </div>

            <button type="submit" disabled={loading} className="btn-teal" style={{ padding: "15px", fontSize: 16, marginTop: 4 }}>
              {loading ? "Creating…" : "Create Account →"}
            </button>
          </form>

          <p style={{ textAlign: "center", fontSize: 12, color: "var(--text-3)", marginTop: 18, lineHeight: 1.6 }}>
            By signing up you agree to our{" "}
            <Link href="#" style={{ color: "var(--teal)" }}>Terms</Link> &{" "}
            <Link href="#" style={{ color: "var(--teal)" }}>Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
