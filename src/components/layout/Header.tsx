"use client";

import { useAuth } from "@/context/AuthContext";
import { Avatar } from "@/components/ui";

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

export default function Header({ title, onMenuClick }: HeaderProps) {
  const { user } = useAuth();

  return (
    <header style={{
      height: "var(--header-h)", background: "var(--surface)",
      borderBottom: "1px solid var(--border)", display: "flex",
      alignItems: "center", padding: "0 28px", gap: 14,
      position: "sticky", top: 0, zIndex: 50,
    }}>
      {/* Hamburger - mobile only */}
      <button
        onClick={onMenuClick}
        className="hamburger-btn"
        style={{ display: "none", flexShrink: 0, alignItems: "center", justifyContent: "center" }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--text)" strokeWidth="2.2">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      <h1 style={{ fontSize: 20, fontWeight: 900, color: "var(--text)", letterSpacing: "-.02em" }}>
        {title}
      </h1>

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
        {/* Search bar - hidden on mobile */}
        <div className="hide-mobile" style={{
          display: "flex", alignItems: "center", gap: 8,
          background: "var(--bg)", border: "1.5px solid var(--border)",
          borderRadius: "var(--radius-pill)", padding: "8px 16px", width: 220,
        }}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="2.2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input placeholder="Search…" style={{ background: "transparent", fontSize: 13, color: "var(--text)", width: "100%" }} />
        </div>

        {/* Notification Bell */}
        <div style={{ position: "relative", cursor: "pointer" }}>
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "var(--bg)", border: "1.5px solid var(--border)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-2)" strokeWidth="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </div>
          <div style={{
            position: "absolute", top: -2, right: -2, width: 16, height: 16,
            background: "var(--red)", borderRadius: "50%", fontSize: 9,
            color: "#fff", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center",
          }}>3</div>
        </div>

        {/* User Avatar */}
        <Avatar name={user?.name || "U"} size={38} />
      </div>
    </header>
  );
}
