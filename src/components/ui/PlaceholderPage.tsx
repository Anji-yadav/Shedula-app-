"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";

interface PlaceholderProps {
  title: string;
  icon: string;
  description: string;
}

export function PlaceholderPage({ title, icon, description }: PlaceholderProps) {
  return (
    <DashboardLayout title={title}>
      <div className="page-content" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 16, animation: "fadeIn .5s ease" }}>{icon}</div>
        <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 8 }}>{title}</h2>
        <p style={{ fontSize: 14, color: "var(--text-3)", maxWidth: 300 }}>{description}</p>
      </div>
    </DashboardLayout>
  );
}
