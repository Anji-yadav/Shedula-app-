"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Avatar } from "@/components/ui";

const NAV_ITEMS = [
  {
    id: "dashboard", label: "Dashboard", href: "/dashboard",
    icon: (c: string) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    id: "doctors", label: "Find Doctor", href: "/doctors",
    icon: (c: string) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    id: "appointments", label: "Appointments", href: "/appointments",
    icon: (c: string) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2">
        <rect x="3" y="4" width="18" height="18" rx="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/>
        <line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
  },
  {
    id: "records", label: "Records", href: "/records",
    icon: (c: string) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/>
        <line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
  },
  {
    id: "profile", label: "Profile", href: "/profile",
    icon: (c: string) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
  {
    id: "settings", label: "Settings", href: "/settings",
    icon: (c: string) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
    ),
  },
];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className={`sidebar${mobileOpen ? " open" : ""}`} style={{
      display: "flex", flexDirection: "column", padding: "0 0 20px",
    }}>
      {/* Logo */}
      <div style={{
        padding: "22px 20px 18px", borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "center", gap: 10, height: "var(--header-h)",
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10, background: "var(--teal)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0,
        }}>🗓</div>
        <span className="sidebar-logo-text" style={{ fontWeight: 900, fontSize: 19, color: "var(--text)", letterSpacing: "-.02em" }}>
          Schedula
        </span>
        {/* Mobile close button */}
        <button onClick={onClose} style={{ marginLeft: "auto" }} className="hide-desktop hamburger-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12"/>
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "16px 10px", display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          const col = active ? "var(--teal)" : "var(--text-3)";
          return (
            <Link key={item.id} href={item.href} onClick={onClose} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "11px 12px",
              borderRadius: 10, background: active ? "var(--teal-light)" : "transparent",
              color: col, textDecoration: "none", fontWeight: active ? 700 : 500,
              fontSize: 14, transition: "all .15s",
            }}>
              {item.icon(col)}
              <span className="sidebar-label">{item.label}</span>
              {active && (
                <span className="sidebar-label" style={{
                  marginLeft: "auto", width: 6, height: 6,
                  borderRadius: "50%", background: "var(--teal)", flexShrink: 0,
                }} />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Card */}
      <div style={{ padding: "14px 10px 0", borderTop: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", marginBottom: 4 }}>
          <Avatar name={user?.name || "U"} size={36} />
          <div className="sidebar-label" style={{ overflow: "hidden" }}>
            <p style={{ fontSize: 13, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {user?.name}
            </p>
            <p style={{ fontSize: 11, color: "var(--text-3)", textTransform: "capitalize" }}>{user?.role}</p>
          </div>
        </div>
        <button onClick={logout} style={{
          display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 10,
          color: "var(--red)", fontSize: 13, fontWeight: 600, width: "100%", fontFamily: "var(--font)",
        }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span className="sidebar-label">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

export { NAV_ITEMS };
