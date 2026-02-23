import React from "react";

/* ── Avatar ─────────────────────────────────────── */
interface AvatarProps {
  name?: string;
  size?: number;
  bg?: string;
  color?: string;
}
export function Avatar({ name = "U", size = 40, bg = "#e6f8fa", color = "#4EC8D4" }: AvatarProps) {
  const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: bg, color,
      fontWeight: 800, fontSize: size * 0.36, display: "flex", alignItems: "center",
      justifyContent: "center", flexShrink: 0, letterSpacing: "-.01em",
    }}>
      {initials}
    </div>
  );
}

/* ── StarRating ─────────────────────────────────── */
interface StarRatingProps { rating: number; size?: number; }
export function StarRating({ rating, size = 13 }: StarRatingProps) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span style={{ fontSize: size, letterSpacing: 1, color: "#f5a623" }}>
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half ? 1 : 0))}
      <span style={{ color: "var(--text-3)", marginLeft: 5, fontSize: size - 1, letterSpacing: 0 }}>
        {rating}
      </span>
    </span>
  );
}

/* ── Chip / Badge ───────────────────────────────── */
interface ChipProps {
  children: React.ReactNode;
  color?: string;
  bg?: string;
}
export function Chip({ children, color = "var(--teal)", bg = "var(--teal-light)" }: ChipProps) {
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px", borderRadius: 99,
      fontSize: 11, fontWeight: 700, color, background: bg,
    }}>
      {children}
    </span>
  );
}

/* ── Divider ────────────────────────────────────── */
export function Divider({ my = 16 }: { my?: number }) {
  return <div style={{ height: 1, background: "var(--border)", margin: `${my}px 0` }} />;
}

/* ── Section Title ──────────────────────────────── */
interface SectionTitleProps {
  children: React.ReactNode;
  action?: string;
  onAction?: () => void;
}
export function SectionTitle({ children, action, onAction }: SectionTitleProps) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <h3 style={{ fontSize: 17, fontWeight: 800, color: "var(--text)" }}>{children}</h3>
      {action && (
        <span onClick={onAction} style={{ fontSize: 13, color: "var(--teal)", fontWeight: 700, cursor: "pointer" }}>
          {action} →
        </span>
      )}
    </div>
  );
}

/* ── Button ─────────────────────────────────────── */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "teal" | "outline" | "ghost";
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
}
export function Button({
  children, variant = "teal", fullWidth = false, size = "md",
  style, className, ...rest
}: ButtonProps) {
  const paddings = { sm: "8px 16px", md: "11px 22px", lg: "15px 28px" };
  const fontSizes = { sm: 13, md: 14, lg: 16 };

  const variantStyles: React.CSSProperties =
    variant === "teal"
      ? { background: "var(--teal)", color: "#fff", boxShadow: "0 4px 18px rgba(78,200,212,.35)" }
      : variant === "outline"
      ? { background: "transparent", color: "var(--teal)", border: "1.5px solid var(--teal)" }
      : { background: "transparent", color: "var(--text-2)", border: "1.5px solid var(--border-2)" };

  return (
    <button
      className={`btn-teal ${className || ""}`}
      style={{
        padding: paddings[size], fontSize: fontSizes[size],
        width: fullWidth ? "100%" : "auto",
        borderRadius: "var(--radius-pill)",
        fontWeight: 700, fontFamily: "var(--font)", cursor: "pointer",
        transition: "all .18s", display: "inline-flex", alignItems: "center",
        justifyContent: "center", gap: 8,
        ...variantStyles, ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ── Input ──────────────────────────────────────── */
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}
export function Input({ label, hint, id, ...rest }: InputProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label htmlFor={id} style={{ fontSize: 13, fontWeight: 700, color: "var(--text-2)", letterSpacing: ".02em" }}>
          {label}
        </label>
      )}
      <input id={id} className="input-field" {...rest} />
      {hint && <p style={{ fontSize: 11, color: "var(--text-3)" }}>{hint}</p>}
    </div>
  );
}

/* ── Select ─────────────────────────────────────── */
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { value: string; label: string }[];
}
export function Select({ label, options, id, ...rest }: SelectProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <label htmlFor={id} style={{ fontSize: 13, fontWeight: 700, color: "var(--text-2)" }}>
          {label}
        </label>
      )}
      <select id={id} className="input-field" style={{ cursor: "pointer" }} {...rest}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

/* ── Empty State ────────────────────────────────── */
interface EmptyStateProps { icon: string; title: string; description?: string; }
export function EmptyState({ icon, title, description }: EmptyStateProps) {
  return (
    <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-3)" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>{icon}</div>
      <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 6, color: "var(--text-2)" }}>{title}</p>
      {description && <p style={{ fontSize: 13 }}>{description}</p>}
    </div>
  );
}

/* ── Stat Card ──────────────────────────────────── */
interface StatCardProps {
  icon: string;
  value: string;
  label: string;
  change: string;
  color: string;
  bg: string;
  delay?: number;
}
export function StatCard({ icon, value, label, change, color, bg, delay = 0 }: StatCardProps) {
  return (
    <div
      className={`card-hover anim-fade-up`}
      style={{
        background: "var(--surface)", borderRadius: "var(--radius)",
        padding: "22px 24px", border: "1px solid var(--border)",
        boxShadow: "var(--shadow-sm)", animationDelay: `${delay}s`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
          {icon}
        </div>
        <span style={{ fontSize: 11, color, background: bg, padding: "3px 8px", borderRadius: 99, fontWeight: 700 }}>
          {change}
        </span>
      </div>
      <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-.03em", marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 600 }}>{label}</div>
    </div>
  );
}
