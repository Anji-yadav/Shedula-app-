"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthPanelLeft from "@/components/auth/AuthPanelLeft";

export default function LoginPage() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile.trim()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    router.push("/otp");
  };

  return (
    <div className="auth-grid">
      <AuthPanelLeft
        icon="🏥"
        title="Healthcare Made Simple"
        subtitle="Book appointments, manage records, and connect with top doctors — all in one place."
        features={["Smart appointment scheduling", "Real-time doctor availability", "Secure medical records"]}
      />

      {/* Right Panel */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px", background: "var(--surface)" }}>
        <div className="anim-fade-up" style={{ width: "100%", maxWidth: 420 }}>
          {/* Logo */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
            <div style={{
              width: 150, height: 115, background: "var(--bg-2)", borderRadius: 20,
              display: "flex", alignItems: "center", justifyContent: "center",
              border: "1.5px solid var(--border)",
            }}>
              <span style={{ fontSize: 15, fontWeight: 800, color: "var(--text-3)" }}>Your Logo</span>
            </div>
          </div>

          <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 6, letterSpacing: "-.02em" }}>Login</h2>
          <p style={{ color: "var(--text-3)", fontSize: 14, marginBottom: 28 }}>
            New here?{" "}
            <Link href="/signup" style={{ color: "var(--teal)", fontWeight: 700 }}>Create an account</Link>
          </p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div>
              <label style={{ fontSize: 13, fontWeight: 700, color: "var(--text-2)", display: "block", marginBottom: 7 }}>
                Mobile / Email
              </label>
              <input
                className="input-field"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="login with Mobile or Email"
                required
              />
            </div>

            {/* Remember + Forgot */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <label style={{ display: "flex", alignItems: "center", gap: 9, cursor: "pointer", fontSize: 13, color: "var(--text-2)", userSelect: "none" }}>
                <div
                  onClick={() => setRemember(!remember)}
                  style={{
                    width: 18, height: 18, borderRadius: 5,
                    border: `2px solid ${remember ? "var(--teal)" : "var(--border-2)"}`,
                    background: remember ? "var(--teal)" : "#fff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all .2s", flexShrink: 0,
                  }}
                >
                  {remember && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                Remember Me
              </label>
              <Link href="#" style={{ fontSize: 13, color: "var(--teal)", fontWeight: 700 }}>Forgot Password?</Link>
            </div>

            <button type="submit" disabled={loading} className="btn-teal" style={{ padding: "15px", fontSize: 16, width: "100%" }}>
              {loading ? "Logging in…" : "Login"}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "22px 0 18px" }}>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>Or login With</span>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          </div>

          {/* Google */}
          <button style={{
            width: "100%", padding: "13px", border: "1.5px solid var(--border)",
            borderRadius: "var(--radius-sm)", display: "flex", alignItems: "center",
            justifyContent: "center", gap: 10, fontSize: 14, fontWeight: 700,
            color: "var(--text)", background: "var(--surface)", fontFamily: "var(--font)", cursor: "pointer",
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <p style={{ textAlign: "center", fontSize: 13, color: "var(--text-3)", marginTop: 28 }}>
            Don't have an account?{" "}
            <Link href="/signup" style={{ color: "var(--teal)", fontWeight: 700 }}>Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
