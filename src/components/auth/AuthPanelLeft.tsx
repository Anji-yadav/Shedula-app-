interface AuthPanelLeftProps {
  icon: string;
  title: string;
  subtitle: string;
  features?: string[];
}

export default function AuthPanelLeft({ icon, title, subtitle, features }: AuthPanelLeftProps) {
  return (
    <div
      className="auth-panel-left"
      style={{
        background: "linear-gradient(145deg, var(--teal-deeper) 0%, var(--teal) 60%, #7fdfea 100%)",
        display: "flex", flexDirection: "column", justifyContent: "center",
        alignItems: "center", padding: 60, position: "relative", overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: -100, right: -100, width: 320, height: 320, borderRadius: "50%", background: "rgba(255,255,255,0.07)" }} />
      <div style={{ position: "absolute", bottom: -80, left: -80, width: 240, height: 240, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />

      <div className="anim-fade-up" style={{ zIndex: 1, textAlign: "center", color: "#fff", maxWidth: 380 }}>
        <div style={{ fontSize: 56, marginBottom: 20 }}>{icon}</div>
        <h1 style={{ fontFamily: "var(--font)", fontSize: 40, fontWeight: 900, lineHeight: 1.15, marginBottom: 16, letterSpacing: "-.03em" }}>
          {title}
        </h1>
        <p style={{ fontSize: 16, opacity: 0.85, lineHeight: 1.7, marginBottom: features ? 40 : 0 }}>
          {subtitle}
        </p>
        {features?.map((f, i) => (
          <div key={f} className={`anim-fade-up d${i + 2}`} style={{
            display: "flex", alignItems: "center", gap: 12,
            marginBottom: 14, textAlign: "left",
          }}>
            <div style={{
              width: 24, height: 24, borderRadius: "50%",
              background: "rgba(255,255,255,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, flexShrink: 0,
            }}>✓</div>
            <span style={{ fontSize: 14, opacity: 0.9 }}>{f}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
