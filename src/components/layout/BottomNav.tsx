"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "./Sidebar";

export default function BottomNav() {
  const pathname = usePathname();
  const items = NAV_ITEMS.slice(0, 5);

  return (
    <nav className="bottom-nav" style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
      background: "var(--surface)", borderTop: "1px solid var(--border)",
      padding: "6px 0 8px",
    }}>
      {items.map((t) => {
        const isActive = pathname === t.href || pathname.startsWith(t.href + "/");
        const col = isActive ? "var(--teal)" : "var(--text-3)";
        return (
          <Link key={t.id} href={t.href} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
            gap: 3, color: col, fontSize: 9.5, fontWeight: isActive ? 800 : 500,
            fontFamily: "var(--font)", padding: "4px 0", textDecoration: "none",
          }}>
            {t.icon(col)}
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
