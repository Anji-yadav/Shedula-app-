"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Sidebar from "./Sidebar";
import Header from "./Header";
import BottomNav from "./BottomNav";

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!user) router.replace("/login");
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="app-layout">
      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="overlay show"
          onClick={() => setMenuOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", zIndex: 99 }}
        />
      )}

      <Sidebar mobileOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="main-area">
        <Header title={title} onMenuClick={() => setMenuOpen(true)} />
        <main>{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
