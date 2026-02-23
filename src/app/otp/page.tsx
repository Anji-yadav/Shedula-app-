"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import AuthPanelLeft from "@/components/auth/AuthPanelLeft";

export default function OTPPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [digits, setDigits] = useState(["7", "4", "", ""]);
  const [timer, setTimer] = useState(55);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTimer((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const tap = (k: string) => {
    if (k === "backspace") {
      const lastFilled = [...digits].reverse().findIndex((d) => d !== "");
      if (lastFilled === -1) return;
      const idx = digits.length - 1 - lastFilled;
      const n = [...digits]; n[idx] = "";
      setDigits(n);
    } else {
      const idx = digits.findIndex((d) => d === "");
      if (idx === -1) return;
      const n = [...digits]; n[idx] = k;
      setDigits(n);
    }
  };

  const handleVerify = async () => {
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 800));
    login({ name: "Priya", role: "patient", mobile: "9111****99", location: "Dombivali, Mumbai" });
    router.push("/dashboard");
  };

  const keys = ["1","2","3","4","5","6","7","8","9","*","0","backspace"];

  return (
    <div style={{ minHeight: "100vh", background: "var(--surface)", display: "flex" }}>
      {/* Left panel */}
      <div style={{ width: "45%" }} className="auth-panel-left">
        <AuthPanelLeft
          icon="🔐"
          title="Verify Your Identity"
          subtitle="We sent a 4-digit code to your mobile number to keep your account secure."
        />
      </div>

      {/* Right / full panel */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "#fff" }}>
        {/* Back */}
        <div style={{ padding: "18px 24px 0", display: "flex", alignItems: "center", gap: 12 }}>
          <button
            onClick={() => router.back()}
            style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2.5">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: "var(--text)" }}>OTP Code Verification</h2>
        </div>

        <div className="anim-fade-up" style={{ flex: 1, display: "flex", flexDirection: "column", padding: "32px 40px 0", maxWidth: 420 }}>
          <p style={{ fontSize: 14, color: "var(--text-2)", marginBottom: 32, lineHeight: 1.6 }}>
            Code has been sent to <strong>+91 111 ******99</strong>
          </p>

          {/* Digit boxes */}
          <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
            {digits.map((d, i) => (
              <div key={i} style={{
                width: 64, height: 64,
                border: `2px solid ${d ? "var(--teal)" : "var(--border-2)"}`,
                borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 26, fontWeight: 900, color: "var(--text)",
                background: d ? "var(--teal-light)" : "var(--surface)",
                boxShadow: d ? "0 2px 10px rgba(78,200,212,0.2)" : "none",
                transition: "all .2s",
              }}>{d}</div>
            ))}
          </div>

          <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 28 }}>
            Resend code in <span style={{ color: "var(--teal)", fontWeight: 800 }}>{timer} s</span>
          </p>

          <button
            onClick={handleVerify}
            disabled={verifying}
            className="btn-teal"
            style={{ padding: "15px 40px", fontSize: 16, width: "100%", maxWidth: 300, marginBottom: 16 }}
          >
            {verifying ? "Verifying…" : "Verify"}
          </button>
        </div>

        {/* Numpad */}
        <div style={{ background: "#f6f6f8", marginTop: "auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)" }}>
            {keys.map((k, i) => (
              <button
                key={i}
                onClick={() => tap(k)}
                style={{
                  padding: "18px 0", fontSize: k === "backspace" ? 0 : 26,
                  fontWeight: 700, color: "var(--text)", background: "none",
                  fontFamily: "var(--font)", display: "flex", alignItems: "center", justifyContent: "center",
                  borderBottom: "1px solid var(--border)",
                  borderRight: (i + 1) % 3 !== 0 ? "1px solid var(--border)" : "none",
                  transition: "background .12s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#ececf0")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
              >
                {k === "backspace" ? (
                  <svg width="26" height="20" viewBox="0 0 26 20" fill="none">
                    <path d="M10 2H24C25.1 2 26 2.9 26 4V16C26 17.1 25.1 18 24 18H10L2 10L10 2Z" stroke="var(--text-2)" strokeWidth="1.8"/>
                    <path d="M15.5 7.5L20.5 12.5M20.5 7.5L15.5 12.5" stroke="var(--text-2)" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                ) : k}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "center", padding: "10px 0 6px" }}>
            <div style={{ width: 120, height: 4, background: "#ccc", borderRadius: 99 }} />
          </div>
        </div>
      </div>
    </div>
  );
}
