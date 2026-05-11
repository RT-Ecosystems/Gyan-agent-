import { useState, useEffect, useRef } from "react";

// ============================================================
// GYAN AGENT BUILDER - Complete App
// Stack: React (prototype) → Next.js mein convert hoga
// Colors: White + Sky Blue
// ============================================================

const COLORS = {
  primary: "#0EA5E9",
  primaryDark: "#0284C7",
  primaryLight: "#BAE6FD",
  primaryGlow: "rgba(14,165,233,0.15)",
  white: "#FFFFFF",
  bgMain: "#F0F9FF",
  bgCard: "#FFFFFF",
  textDark: "#0C1A2E",
  textMid: "#334155",
  textLight: "#64748B",
  border: "#E0F2FE",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
};

// ============================================================
// ICONS
// ============================================================
const Icon = ({ name, size = 20, color = COLORS.primary }) => {
  const icons = {
    bot: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <rect x="3" y="11" width="18" height="10" rx="2"/>
        <circle cx="12" cy="5" r="2"/>
        <path d="M12 7v4M8 15h.01M16 15h.01"/>
      </svg>
    ),
    agent: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <circle cx="12" cy="8" r="4"/>
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
        <circle cx="19" cy="8" r="2" fill={color}/>
        <circle cx="5" cy="8" r="2" fill={color}/>
      </svg>
    ),
    swarm: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <circle cx="12" cy="12" r="3"/>
        <circle cx="5" cy="5" r="2"/>
        <circle cx="19" cy="5" r="2"/>
        <circle cx="5" cy="19" r="2"/>
        <circle cx="19" cy="19" r="2"/>
        <path d="M7 7l3 3M14 7l3-3M7 17l3-3M14 14l3 3"/>
      </svg>
    ),
    super: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <polygon points="12,2 15,9 22,9 16,14 18,21 12,17 6,21 8,14 2,9 9,9"/>
      </svg>
    ),
    dashboard: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1"/>
        <rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/>
        <rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
    settings: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
      </svg>
    ),
    deploy: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    plus: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
        <path d="M12 5v14M5 12h14"/>
      </svg>
    ),
    chat: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    key: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <circle cx="7" cy="17" r="4"/>
        <path d="M10.85 13.15L19 5M18 6l2 2M15 9l2 2"/>
      </svg>
    ),
    crown: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <path d="M2 20h20M4 20L2 8l6 4 4-6 4 6 6-4-2 12"/>
      </svg>
    ),
    send: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z"/>
      </svg>
    ),
    close: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
        <path d="M18 6L6 18M6 6l12 12"/>
      </svg>
    ),
    check: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
        <path d="M20 6L9 17l-5-5"/>
      </svg>
    ),
    upi: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <path d="M2 10h20"/>
      </svg>
    ),
    logout: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
      </svg>
    ),
    copy: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <rect x="9" y="9" width="13" height="13" rx="2"/>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
      </svg>
    ),
    upload: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>
      </svg>
    ),
    zap: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
        <polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/>
      </svg>
    ),
  };
  return icons[name] || null;
};

// ============================================================
// MOCK DATA
// ============================================================
const MOCK_USER = {
  name: "Arjun Kumar",
  email: "arjun@example.com",
  plan: "free",
  avatar: "AK",
};

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: 0,
    color: COLORS.textLight,
    features: ["1 Agent", "3 Bots", "100 msgs/day", "Basic APIs"],
    limits: { agents: 1, bots: 3, swarm: 0, super: 0 },
  },
  {
    id: "starter",
    name: "Starter",
    price: 199,
    color: COLORS.primary,
    features: ["5 Agents", "15 Bots", "1000 msgs/day", "All APIs", "Telegram Deploy"],
    limits: { agents: 5, bots: 15, swarm: 1, super: 0 },
  },
  {
    id: "pro",
    name: "Pro",
    price: 499,
    color: "#7C3AED",
    features: ["20 Agents", "5 Swarm Agents", "5000 msgs/day", "WhatsApp Deploy", "Priority Support"],
    limits: { agents: 20, bots: 100, swarm: 5, super: 1 },
  },
  {
    id: "ultra",
    name: "Ultra",
    price: 999,
    color: "#F59E0B",
    features: ["Unlimited Everything", "Super Agent", "All Deployments", "Docker Export", "24/7 Support"],
    limits: { agents: 999, bots: 999, swarm: 999, super: 999 },
  },
];

const AGENT_TYPES = [
  { id: "bot", label: "Bot", desc: "Single task performer", icon: "bot", color: "#10B981", maxSub: 0 },
  { id: "agent", label: "Agent", desc: "Controls 5 Bots", icon: "agent", color: COLORS.primary, maxSub: 5 },
  { id: "swarm", label: "Swarm Agent", desc: "Controls 5 Agents", icon: "swarm", color: "#7C3AED", maxSub: 5 },
  { id: "super", label: "Super Agent", desc: "Controls 5 Swarms", icon: "super", color: "#F59E0B", maxSub: 5 },
];

const LLM_APIS = [
  { id: "cerebras", name: "Cerebras", model: "Llama 3.1 70B", speed: "Ultra Fast", free: true },
  { id: "cloudflare", name: "Cloudflare Workers AI", model: "Llama 3 / DeepSeek", speed: "Fast", free: true },
  { id: "sambanova", name: "Sambanova", model: "Llama 3.1", speed: "Fast", free: true },
  { id: "aiml", name: "AI/ML API", model: "Multiple Models", speed: "Medium", free: true },
  { id: "freellm", name: "Free LLM API", model: "Various", speed: "Medium", free: true },
  { id: "zeta", name: "Zeta AI", model: "Custom", speed: "Medium", free: true },
];

const DEPLOY_OPTIONS = [
  { id: "widget", name: "Website Widget", icon: "🌐", desc: "Embed on any website" },
  { id: "telegram", name: "Telegram Bot", icon: "✈️", desc: "Deploy as Telegram bot" },
  { id: "whatsapp", name: "WhatsApp", icon: "💬", desc: "WhatsApp Business API" },
  { id: "instagram", name: "Instagram", icon: "📸", desc: "Instagram DM bot" },
  { id: "render", name: "Render.com", icon: "☁️", desc: "Free cloud hosting" },
  { id: "docker", name: "Docker Export", icon: "🐳", desc: "Download container file" },
];

// ============================================================
// COMPONENTS
// ============================================================

const Badge = ({ children, color = COLORS.primary, small = false }) => (
  <span style={{
    background: `${color}20`,
    color: color,
    border: `1px solid ${color}40`,
    borderRadius: 20,
    padding: small ? "2px 8px" : "4px 12px",
    fontSize: small ? 11 : 12,
    fontWeight: 600,
    letterSpacing: 0.3,
  }}>{children}</span>
);

const Button = ({ children, onClick, variant = "primary", size = "md", icon, disabled = false, style = {} }) => {
  const [hovered, setHovered] = useState(false);
  const sizes = { sm: { padding: "6px 14px", fontSize: 13 }, md: { padding: "10px 20px", fontSize: 14 }, lg: { padding: "14px 28px", fontSize: 16 } };
  const variants = {
    primary: { background: hovered ? COLORS.primaryDark : COLORS.primary, color: "#fff", border: "none" },
    outline: { background: hovered ? COLORS.primaryGlow : "transparent", color: COLORS.primary, border: `1.5px solid ${COLORS.primary}` },
    ghost: { background: hovered ? COLORS.bgMain : "transparent", color: COLORS.textMid, border: "none" },
    danger: { background: hovered ? "#DC2626" : COLORS.danger, color: "#fff", border: "none" },
  };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...sizes[size],
        ...variants[variant],
        borderRadius: 10,
        fontWeight: 600,
        cursor: disabled ? "not-allowed",
        opacity: disabled ? 0.5 : 1,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        transition: "all 0.2s",
        fontFamily: "inherit",
        ...style,
      }}
    >
      {icon && <Icon name={icon} size={16} color={variant === "primary" || variant === "danger" ? "#fff" : COLORS.primary} />}
      {children}
    </button>
  );
};

const Card = ({ children, style = {}, onClick, hover = false }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: COLORS.bgCard,
        border: `1.5px solid ${hovered && hover ? COLORS.primary : COLORS.border}`,
        borderRadius: 16,
        padding: 24,
        cursor: onClick ? "pointer" : "default",
        transition: "all 0.2s",
        boxShadow: hovered && hover ? `0 4px 24px ${COLORS.primaryGlow}` : "0 2px 8px rgba(0,0,0,0.04)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Modal = ({ open, onClose, title, children, width = 500 }) => {
  if (!open) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000, padding: 20, backdropFilter: "blur(4px)",
    }}>
      <div style={{
        background: "#fff", borderRadius: 20, padding: 32,
        width: "100%", maxWidth: width, maxHeight: "90vh",
        overflowY: "auto", position: "relative",
        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: COLORS.textDark }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <Icon name="close" size={20} color={COLORS.textLight} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

const Input = ({ label, value, onChange, placeholder, type = "text", hint }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textMid, marginBottom: 6 }}>{label}</label>}
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: "100%", padding: "10px 14px", borderRadius: 10,
        border: `1.5px solid ${COLORS.border}`, fontSize: 14,
        color: COLORS.textDark, background: COLORS.bgMain,
        outline: "none", fontFamily: "inherit", boxSizing: "border-box",
        transition: "border 0.2s",
      }}
      onFocus={e => e.target.style.borderColor = COLORS.primary}
      onBlur={e => e.target.style.borderColor = COLORS.border}
    />
    {hint && <p style={{ margin: "4px 0 0", fontSize: 12, color: COLORS.textLight }}>{hint}</p>}
  </div>
);

const Select = ({ label, value, onChange, options }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textMid, marginBottom: 6 }}>{label}</label>}
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        width: "100%", padding: "10px 14px", borderRadius: 10,
        border: `1.5px solid ${COLORS.border}`, fontSize: 14,
        color: COLORS.textDark, background: COLORS.bgMain,
        outline: "none", fontFamily: "inherit", cursor: "pointer",
      }}
    >
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  </div>
);

const Textarea = ({ label, value, onChange, placeholder, rows = 4 }) => (
  <div style={{ marginBottom: 16 }}>
    {label && <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textMid, marginBottom: 6 }}>{label}</label>}
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      style={{
        width: "100%", padding: "10px 14px", borderRadius: 10,
        border: `1.5px solid ${COLORS.border}`, fontSize: 14,
        color: COLORS.textDark, background: COLORS.bgMain,
        outline: "none", fontFamily: "inherit", resize: "vertical",
        boxSizing: "border-box",
      }}
      onFocus={e => e.target.style.borderColor = COLORS.primary}
      onBlur={e => e.target.style.borderColor = COLORS.border}
    />
  </div>
);

// ============================================================
// LOGIN PAGE
// ============================================================
const LoginPage = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(MOCK_USER); }, 1500);
  };

  return (
    <div style={{
      minHeight: "100vh", background: `linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 50%, #BAE6FD 100%)`,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
    }}>
      {/* Background decoration */}
      <div style={{ position: "fixed", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: `${COLORS.primary}10`, pointerEvents: "none" }} />
      <div style={{ position: "fixed", bottom: -150, left: -100, width: 500, height: 500, borderRadius: "50%", background: `${COLORS.primary}08`, pointerEvents: "none" }} />

      <div style={{ width: "100%", maxWidth: 420, position: "relative" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            width: 72, height: 72, borderRadius: 20,
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px", boxShadow: `0 8px 32px ${COLORS.primaryGlow}`,
          }}>
            <span style={{ fontSize: 36 }}>🧠</span>
          </div>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: COLORS.textDark, letterSpacing: -0.5 }}>
            ज्ञान Agent Builder
          </h1>
          <p style={{ margin: "8px 0 0", color: COLORS.textLight, fontSize: 15 }}>
            AI Agents बनाओ, Deploy करो
          </p>
        </div>

        {/* Card */}
        <Card style={{ padding: 40 }}>
          <h2 style={{ margin: "0 0 8px", fontSize: 22, fontWeight: 700, color: COLORS.textDark }}>
            स्वागत है! 👋
          </h2>
          <p style={{ margin: "0 0 32px", color: COLORS.textLight, fontSize: 14, lineHeight: 1.6 }}>
            अपने Google account से login करो और अपना पहला AI Agent बनाना शुरू करो।
          </p>

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: "100%", padding: "14px 20px",
              background: loading ? COLORS.bgMain : "#fff",
              border: `2px solid ${COLORS.border}`,
              borderRadius: 12, cursor: loading ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
              fontSize: 15, fontWeight: 600, color: COLORS.textDark,
              transition: "all 0.2s", fontFamily: "inherit",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            {loading ? (
              <span style={{ color: COLORS.textLight }}>Login हो रहा है...</span>
            ) : (
              <>
                <svg width="20" height="20" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google से Login करो
              </>
            )}
          </button>

          <div style={{ margin: "24px 0", borderTop: `1px solid ${COLORS.border}` }} />

          <p style={{ margin: 0, fontSize: 12, color: COLORS.textLight, textAlign: "center", lineHeight: 1.6 }}>
            Login करके आप हमारी Privacy Policy से सहमत हैं।<br/>
            आपका data Firebase पर secure रहेगा।
          </p>
        </Card>

        {/* Features */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginTop: 20 }}>
          {[
            { icon: "🤖", text: "AI Agents" },
            { icon: "🔒", text: "Secure" },
            { icon: "🚀", text: "Fast Deploy" },
          ].map(f => (
            <div key={f.text} style={{ textAlign: "center", padding: 12, background: "rgba(255,255,255,0.7)", borderRadius: 12, backdropFilter: "blur(8px)" }}>
              <div style={{ fontSize: 20 }}>{f.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.textMid, marginTop: 4 }}>{f.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// SIDEBAR
// ============================================================
const Sidebar = ({ active, setActive, user, onLogout }) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "bots", label: "Bots", icon: "bot" },
    { id: "agents", label: "Agents", icon: "agent" },
    { id: "swarm", label: "Swarm Agents", icon: "swarm" },
    { id: "super", label: "Super Agent", icon: "super" },
    { id: "deploy", label: "Deploy", icon: "deploy" },
    { id: "apikeys", label: "API Keys", icon: "key" },
    { id: "premium", label: "Premium", icon: "crown" },
    { id: "settings", label: "Settings", icon: "settings" },
  ];

  return (
    <div style={{
      width: 240, minHeight: "100vh", background: "#fff",
      borderRight: `1.5px solid ${COLORS.border}`,
      display: "flex", flexDirection: "column",
      position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18,
          }}>🧠</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: COLORS.textDark, lineHeight: 1.2 }}>ज्ञान Agent</div>
            <div style={{ fontSize: 11, color: COLORS.textLight }}>Builder</div>
          </div>
        </div>
      </div>

      {/* Plan Badge */}
      <div style={{ padding: "12px 20px", borderBottom: `1px solid ${COLORS.border}` }}>
        <Badge color={user.plan === "free" ? COLORS.textLight : COLORS.primary}>
          {user.plan === "free" ? "Free Plan" : user.plan + " Plan"}
        </Badge>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 12px", overflowY: "auto" }}>
        {navItems.map(item => (
          <div
            key={item.id}
            onClick={() => setActive(item.id)}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "10px 12px", borderRadius: 10, marginBottom: 2,
              cursor: "pointer", transition: "all 0.15s",
              background: active === item.id ? `${COLORS.primary}15` : "transparent",
              color: active === item.id ? COLORS.primary : COLORS.textMid,
              fontWeight: active === item.id ? 600 : 500,
              fontSize: 14,
            }}
          >
            <Icon name={item.icon} size={18} color={active === item.id ? COLORS.primary : COLORS.textLight} />
            {item.label}
            {item.id === "premium" && (
              <span style={{ marginLeft: "auto", background: "#F59E0B20", color: "#F59E0B", borderRadius: 6, padding: "1px 6px", fontSize: 10, fontWeight: 700 }}>NEW</span>
            )}
          </div>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: "16px 20px", borderTop: `1px solid ${COLORS.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 700, fontSize: 13,
          }}>{user.avatar}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.textDark, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.name}</div>
            <div style={{ fontSize: 11, color: COLORS.textLight }}>Free Plan</div>
          </div>
          <button onClick={onLogout} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
            <Icon name="logout" size={16} color={COLORS.textLight} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// DASHBOARD PAGE
// ============================================================
const DashboardPage = ({ user, setActive, agents, bots }) => {
  const stats = [
    { label: "Total Bots", value: bots.length, icon: "bot", color: "#10B981" },
    { label: "Total Agents", value: agents.filter(a => a.type === "agent").length, icon: "agent", color: COLORS.primary },
    { label: "Swarm Agents", value: agents.filter(a => a.type === "swarm").length, icon: "swarm", color: "#7C3AED" },
    { label: "Super Agents", value: agents.filter(a => a.type === "super").length, icon: "super", color: "#F59E0B" },
  ];

  return (
    <div>
      {/* Welcome */}
      <div style={{
        background: `linear-gradient(135deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
        borderRadius: 20, padding: 32, marginBottom: 28, color: "#fff",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", right: -20, top: -20, fontSize: 120, opacity: 0.1 }}>🧠</div>
        <h2 style={{ margin: "0 0 8px", fontSize: 24, fontWeight: 800 }}>
          नमस्ते, {user.name.split(" ")[0]}! 👋
        </h2>
        <p style={{ margin: "0 0 20px", opacity: 0.85, fontSize: 15 }}>
          आज अपना नया AI Agent बनाओ और deploy करो।
        </p>
        <Button onClick={() => setActive("agents")} style={{ background: "#fff", color: COLORS.primary }}>
          + नया Agent बनाओ
        </Button>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
        {stats.map(s => (
          <Card key={s.label} style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={20} color={s.color} />
              </div>
              <span style={{ fontSize: 28, fontWeight: 800, color: COLORS.textDark }}>{s.value}</span>
            </div>
            <div style={{ fontSize: 13, color: COLORS.textLight, fontWeight: 500 }}>{s.label}</div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 700, color: COLORS.textDark }}>Quick Actions</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
        {AGENT_TYPES.map(type => (
          <Card key={type.id} hover onClick={() => setActive(type.id === "bot" ? "bots" : type.id === "agent" ? "agents" : type.id)} style={{ padding: 20, cursor: "pointer" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: `${type.color}15`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
              <Icon name={type.icon} size={22} color={type.color} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.textDark, marginBottom: 4 }}>{type.label} बनाओ</div>
            <div style={{ fontSize: 12, color: COLORS.textLight }}>{type.desc}</div>
          </Card>
        ))}
        <Card hover onClick={() => setActive("deploy")} style={{ padding: 20, cursor: "pointer" }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: `${COLORS.primary}15`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
            <Icon name="deploy" size={22} color={COLORS.primary} />
          </div>
          <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.textDark, marginBottom: 4 }}>Deploy करो</div>
          <div style={{ fontSize: 12, color: COLORS.textLight }}>6+ platforms पर</div>
        </Card>
      </div>

      {/* Plan info */}
      <Card style={{ background: `linear-gradient(135deg, ${COLORS.bgMain}, #E0F2FE)`, border: `1.5px solid ${COLORS.primaryLight}` }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.textDark, marginBottom: 4 }}>Free Plan की Limits</div>
            <div style={{ fontSize: 13, color: COLORS.textLight }}>1 Agent • 3 Bots • 100 msgs/day</div>
          </div>
          <Button onClick={() => setActive("premium")} icon="crown">Upgrade करो</Button>
        </div>
      </Card>
    </div>
  );
};

// ============================================================
// BOT BUILDER
// ============================================================
const BotBuilder = ({ bots, setBots }) => {
  const [showModal, setShowModal] = useState(false);
  const [editBot, setEditBot] = useState(null);
  const [form, setForm] = useState({ name: "", desc: "", api: "cerebras", prompt: "", personality: "helpful" });

  const openCreate = () => { setForm({ name: "", desc: "", api: "cerebras", prompt: "", personality: "helpful" }); setEditBot(null); setShowModal(true); };
  const openEdit = (bot) => { setForm({ name: bot.name, desc: bot.desc, api: bot.api, prompt: bot.prompt, personality: bot.personality }); setEditBot(bot); setShowModal(true); };

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (editBot) {
      setBots(prev => prev.map(b => b.id === editBot.id ? { ...b, ...form } : b));
    } else {
      setBots(prev => [...prev, { ...form, id: Date.now(), created: new Date().toLocaleDateString("hi-IN") }]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => setBots(prev => prev.filter(b => b.id !== id));

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textDark }}>Bots</h2>
          <p style={{ margin: "4px 0 0", color: COLORS.textLight, fontSize: 14 }}>Basic AI task performers</p>
        </div>
        <Button onClick={openCreate} icon="plus">नया Bot बनाओ</Button>
      </div>

      {bots.length === 0 ? (
        <Card style={{ textAlign: "center", padding: 60 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🤖</div>
          <h3 style={{ margin: "0 0 8px", color: COLORS.textDark }}>कोई Bot नहीं है</h3>
          <p style={{ margin: "0 0 20px", color: COLORS.textLight }}>अपना पहला Bot बनाओ</p>
          <Button onClick={openCreate} icon="plus">Bot बनाओ</Button>
        </Card>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {bots.map(bot => (
            <Card key={bot.id} hover style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "#10B98115", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name="bot" size={22} color="#10B981" />
                </div>
                <Badge color="#10B981" small>Bot</Badge>
              </div>
              <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: COLORS.textDark }}>{bot.name}</h3>
              <p style={{ margin: "0 0 12px", fontSize: 13, color: COLORS.textLight, lineHeight: 1.5 }}>{bot.desc || "No description"}</p>
              <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
                <Badge color={COLORS.primary} small>{LLM_APIS.find(a => a.id === bot.api)?.name || bot.api}</Badge>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Button onClick={() => openEdit(bot)} variant="outline" size="sm">Edit</Button>
                <Button onClick={() => handleDelete(bot.id)} variant="ghost" size="sm">Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)} title={editBot ? "Bot Edit करो" : "नया Bot बनाओ"}>
        <Input label="Bot का नाम *" value={form.name} onChange={v => setForm(p => ({ ...p, name: v }))} placeholder="जैसे: Customer Support Bot" />
        <Input label="Description" value={form.desc} onChange={v => setForm(p => ({ ...p, desc: v }))} placeholder="यह bot क्या करेगा?" />
        <Select label="AI Model (API)" value={form.api} onChange={v => setForm(p => ({ ...p, api: v }))}
          options={LLM_APIS.map(a => ({ value: a.id, label: `${a.name} - ${a.model}` }))} />
        <Select label="Personality" value={form.personality} onChange={v => setForm(p => ({ ...p, personality: v }))}
          options={[
            { value: "helpful", label: "Helpful & Friendly" },
            { value: "professional", label: "Professional" },
            { value: "casual", label: "Casual & Fun" },
            { value: "formal", label: "Formal" },
          ]} />
        <Textarea label="System Prompt" value={form.prompt} onChange={v => setForm(p => ({ ...p, prompt: v }))}
          placeholder="Bot को बताओ वो क्या करे, कैसे बात करे..." rows={4} />
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8 }}>
          <Button onClick={() => setShowModal(false)} variant="ghost">Cancel</Button>
          <Button onClick={handleSave} disabled={!form.name.trim()}>{editBot ? "Update करो" : "Bot बनाओ"}</Button>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// AGENT BUILDER
// ============================================================
const AgentBuilder = ({ agents, setAgents, bots, type = "agent" }) => {
  const typeConfig = AGENT_TYPES.find(t => t.id === type);
  const [showModal, setShowModal] = useState(false);
  const [editAgent, setEditAgent] = useState(null);
  const [form, setForm] = useState({ name: "", desc: "", api: "cerebras", prompt: "", selectedSubs: [] });
  const [chatAgent, setChatAgent] = useState(null);
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatRef = useRef(null);

  const subItems = type === "agent" ? bots : agents.filter(a => a.type === (type === "swarm" ? "agent" : "swarm"));
  const filteredAgents = agents.filter(a => a.type === type);

  const openCreate = () => { setForm({ name: "", desc: "", api: "cerebras", prompt: "", selectedSubs: [] }); setEditAgent(null); setShowModal(true); };

  const handleSave = () => {
    if (!form.name.trim()) return;
    const newAgent = { ...form, id: Date.now(), type, created: new Date().toLocaleDateString("hi-IN") };
    if (editAgent) {
      setAgents(prev => prev.map(a => a.id === editAgent.id ? { ...a, ...newAgent } : a));
    } else {
      setAgents(prev => [...prev, newAgent]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => setAgents(prev => prev.filter(a => a.id !== id));

  const toggleSub = (id) => {
    setForm(p => {
      const has = p.selectedSubs.includes(id);
      if (has) return { ...p, selectedSubs: p.selectedSubs.filter(s => s !== id) };
      if (p.selectedSubs.length >= 5) return p;
      return { ...p, selectedSubs: [...p.selectedSubs, id] };
    });
  };

  const openChat = (agent) => {
    setChatAgent(agent);
    setChatHistory([{ role: "assistant", text: `नमस्ते! मैं ${agent.name} हूं। आप मुझसे क्या पूछना चाहते हैं?` }]);
    setChatMsg("");
  };

  const sendChat = async () => {
    if (!chatMsg.trim() || chatLoading) return;
    const userMsg = chatMsg.trim();
    setChatMsg("");
    setChatHistory(p => [...p, { role: "user", text: userMsg }]);
    setChatLoading(true);
    // Simulate API response
    setTimeout(() => {
      setChatHistory(p => [...p, { role: "assistant", text: `[${chatAgent.name}] आपने पूछा: "${userMsg}" — मैं ${LLM_APIS.find(a => a.id === chatAgent.api)?.name} का इस्तेमाल करके आपकी मदद कर रहा हूं! (Real app में actual API call होगी)` }]);
      setChatLoading(false);
    }, 1000);
  };

  useEffect(() => { if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight; }, [chatHistory]);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textDark }}>{typeConfig?.label}s</h2>
          <p style={{ margin: "4px 0 0", color: COLORS.textLight, fontSize: 14 }}>{typeConfig?.desc}</p>
        </div>
        <Button onClick={openCreate} icon="plus">नया {typeConfig?.label} बनाओ</Button>
      </div>

      {filteredAgents.length === 0 ? (
        <Card style={{ textAlign: "center", padding: 60 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>
            {type === "agent" ? "🤖" : type === "swarm" ? "🐝" : "⭐"}
          </div>
          <h3 style={{ margin: "0 0 8px", color: COLORS.textDark }}>कोई {typeConfig?.label} नहीं है</h3>
          <p style={{ margin: "0 0 20px", color: COLORS.textLight }}>अपना पहला {typeConfig?.label} बनाओ</p>
          <Button onClick={openCreate} icon="plus">{typeConfig?.label} बनाओ</Button>
        </Card>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {filteredAgents.map(agent => (
            <Card key={agent.id} hover style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${typeConfig?.color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={typeConfig?.icon} size={22} color={typeConfig?.color} />
                </div>
                <Badge color={typeConfig?.color} small>{typeConfig?.label}</Badge>
              </div>
              <h3 style={{ margin: "0 0 4px", fontSize: 15, fontWeight: 700, color: COLORS.textDark }}>{agent.name}</h3>
              <p style={{ margin: "0 0 12px", fontSize: 13, color: COLORS.textLight }}>{agent.desc || "No description"}</p>
              <div style={{ fontSize: 12, color: COLORS.textLight, marginBottom: 12 }}>
                {agent.selectedSubs?.length || 0} sub-units connected
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <Button onClick={() => openChat(agent)} variant="primary" size="sm" icon="chat">Test</Button>
                <Button onClick={() => handleDelete(agent.id)} variant="ghost" size="sm">Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={`नया ${typeConfig?.label} बनाओ`} width={560}>
        <Input label="नाम *" value={form.name} onChange={v => setForm(p => ({ ...p, name: v }))} placeholder={`जैसे: My ${typeConfig?.label}`} />
        <Input label="Description" value={form.desc} onChange={v => setForm(p => ({ ...p, desc: v }))} placeholder="यह क्या करेगा?" />
        <Select label="AI Model" value={form.api} onChange={v => setForm(p => ({ ...p, api: v }))}
          options={LLM_APIS.map(a => ({ value: a.id, label: `${a.name} - ${a.model}` }))} />
        <Textarea label="System Prompt" value={form.prompt} onChange={v => setForm(p => ({ ...p, prompt: v }))} placeholder="Instructions..." />

        {subItems.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textMid, marginBottom: 8 }}>
              Sub-units Select करो (max 5): {form.selectedSubs.length}/5
            </label>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 200, overflowY: "auto" }}>
              {subItems.map(sub => (
                <div
                  key={sub.id}
                  onClick={() => toggleSub(sub.id)}
                  style={{
                    padding: "10px 14px", borderRadius: 10, cursor: "pointer",
                    border: `1.5px solid ${form.selectedSubs.includes(sub.id) ? COLORS.primary : COLORS.border}`,
                    background: form.selectedSubs.includes(sub.id) ? COLORS.primaryGlow : COLORS.bgMain,
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    transition: "all 0.15s",
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 500, color: COLORS.textDark }}>{sub.name}</span>
                  {form.selectedSubs.includes(sub.id) && <Icon name="check" size={16} color={COLORS.primary} />}
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <Button onClick={() => setShowModal(false)} variant="ghost">Cancel</Button>
          <Button onClick={handleSave} disabled={!form.name.trim()}>{typeConfig?.label} बनाओ</Button>
        </div>
      </Modal>

      {/* Chat Modal */}
      <Modal open={!!chatAgent} onClose={() => setChatAgent(null)} title={`Test: ${chatAgent?.name}`} width={560}>
        <div ref={chatRef} style={{ height: 300, overflowY: "auto", marginBottom: 16, padding: 16, background: COLORS.bgMain, borderRadius: 12 }}>
          {chatHistory.map((m, i) => (
            <div key={i} style={{ marginBottom: 12, display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
              <div style={{
                maxWidth: "80%", padding: "10px 14px", borderRadius: 14,
                background: m.role === "user" ? COLORS.primary : "#fff",
                color: m.role === "user" ? "#fff" : COLORS.textDark,
                fontSize: 13, lineHeight: 1.5,
                boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
              }}>{m.text}</div>
            </div>
          ))}
          {chatLoading && (
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <div style={{ padding: "10px 14px", background: "#fff", borderRadius: 14, fontSize: 13, color: COLORS.textLight }}>
                सोच रहा हूं...
              </div>
            </div>
          )}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <input
            value={chatMsg}
            onChange={e => setChatMsg(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendChat()}
            placeholder="Message लिखो..."
            style={{ flex: 1, padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.border}`, fontSize: 14, fontFamily: "inherit", outline: "none" }}
          />
          <Button onClick={sendChat} icon="send" disabled={!chatMsg.trim() || chatLoading}>भेजो</Button>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// DEPLOY PAGE
// ============================================================
const DeployPage = ({ agents, bots }) => {
  const [selectedAgent, setSelectedAgent] = useState("");
  const [selectedDeploy, setSelectedDeploy] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [upiModal, setUpiModal] = useState(false);
  const allAgents = [...bots.map(b => ({ ...b, type: "bot" })), ...agents];

  const handleDeploy = (option) => {
    setSelectedDeploy(option);
    setShowModal(true);
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textDark }}>Deploy करो</h2>
        <p style={{ margin: "4px 0 0", color: COLORS.textLight, fontSize: 14 }}>अपने Agent को कहीं भी deploy करो</p>
      </div>

      {/* Select Agent */}
      <Card style={{ marginBottom: 24 }}>
        <Select
          label="कौनसा Agent deploy करना है?"
          value={selectedAgent}
          onChange={setSelectedAgent}
          options={[{ value: "", label: "Agent Select करो..." }, ...allAgents.map(a => ({ value: a.id, label: `${a.name} (${a.type})` }))]}
        />
      </Card>

      {/* Deploy Options */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {DEPLOY_OPTIONS.map(option => (
          <Card key={option.id} hover onClick={() => handleDeploy(option)} style={{ padding: 24, cursor: "pointer", textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>{option.icon}</div>
            <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.textDark, marginBottom: 4 }}>{option.name}</div>
            <div style={{ fontSize: 12, color: COLORS.textLight, marginBottom: 16 }}>{option.desc}</div>
            <Button size="sm" variant="outline" onClick={() => handleDeploy(option)}>Deploy करो</Button>
          </Card>
        ))}
      </div>

      {/* Deploy Config Modal */}
      <Modal open={showModal} onClose={() => setShowModal(false)} title={`${selectedDeploy?.name} पर Deploy`}>
        {selectedDeploy?.id === "widget" && (
          <div>
            <p style={{ color: COLORS.textMid, fontSize: 14, marginBottom: 16 }}>यह code अपनी website पर paste करो:</p>
            <div style={{ background: "#1E293B", borderRadius: 10, padding: 16, fontFamily: "monospace", fontSize: 12, color: "#E2E8F0", lineHeight: 1.6, position: "relative" }}>
              {`<script src="https://gyan-agent.vercel.app/widget.js"
  data-agent-id="${selectedAgent || 'YOUR_AGENT_ID'}"
  data-primary-color="#0EA5E9">
</script>`}
              <button onClick={() => navigator.clipboard?.writeText("<!-- code -->")} style={{ position: "absolute", top: 8, right: 8, background: "none", border: "none", cursor: "pointer" }}>
                <Icon name="copy" size={14} color="#94A3B8" />
              </button>
            </div>
          </div>
        )}
        {selectedDeploy?.id === "telegram" && (
          <div>
            <Input label="Telegram Bot Token" value="" onChange={() => {}} placeholder="BotFather से token लो" />
            <p style={{ fontSize: 13, color: COLORS.textLight }}>1. t.me/BotFather पर जाओ → /newbot → Token copy करो</p>
          </div>
        )}
        {selectedDeploy?.id === "docker" && (
          <div>
            <p style={{ color: COLORS.textMid, fontSize: 14, marginBottom: 16 }}>Docker container download करो:</p>
            <Button icon="upload" style={{ width: "100%", justifyContent: "center" }}>Dockerfile Download करो</Button>
          </div>
        )}
        {selectedDeploy?.id === "render" && (
          <div>
            <p style={{ color: COLORS.textMid, fontSize: 14 }}>Render.com पर free deploy करो:</p>
            <ol style={{ color: COLORS.textMid, fontSize: 13, lineHeight: 2 }}>
              <li>GitHub repo connect करो</li>
              <li>Environment variables डालो</li>
              <li>Deploy!</li>
            </ol>
          </div>
        )}
        <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
          <Button onClick={() => setShowModal(false)}>Done</Button>
        </div>
      </Modal>
    </div>
  );
};

// ============================================================
// API KEYS PAGE
// ============================================================
const ApiKeysPage = () => {
  const [keys, setKeys] = useState({ cerebras: "", cloudflare: "", sambanova: "", aiml: "", freellm: "", zeta: "" });
  const [saved, setSaved] = useState({});
  const [visible, setVisible] = useState({});

  const handleSave = (id) => {
    setSaved(p => ({ ...p, [id]: true }));
    setTimeout(() => setSaved(p => ({ ...p, [id]: false })), 2000);
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textDark }}>API Keys</h2>
        <p style={{ margin: "4px 0 0", color: COLORS.textLight, fontSize: 14 }}>सभी API keys AES-256 encryption से secure हैं</p>
      </div>

      <Card style={{ background: `${COLORS.warning}10`, border: `1.5px solid ${COLORS.warning}40`, marginBottom: 24, padding: 16 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 20 }}>🔒</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.textDark }}>Security Notice</div>
            <div style={{ fontSize: 13, color: COLORS.textMid }}>आपकी API keys end-to-end encrypted हैं। हम इन्हें कभी plain text में store नहीं करते।</div>
          </div>
        </div>
      </Card>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {LLM_APIS.map(api => (
          <Card key={api.id} style={{ padding: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.textDark }}>{api.name}</div>
                <div style={{ fontSize: 12, color: COLORS.textLight }}>{api.model} • {api.speed}</div>
              </div>
              <Badge color="#10B981" small>Free</Badge>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1, position: "relative" }}>
                <input
                  type={visible[api.id] ? "text" : "password"}
                  value={keys[api.id]}
                  onChange={e => setKeys(p => ({ ...p, [api.id]: e.target.value }))}
                  placeholder={`${api.name} API Key डालो`}
                  style={{
                    width: "100%", padding: "10px 40px 10px 14px", borderRadius: 10,
                    border: `1.5px solid ${COLORS.border}`, fontSize: 13,
                    fontFamily: "monospace", background: COLORS.bgMain, outline: "none",
                    boxSizing: "border-box",
                  }}
                />
                <button
                  onClick={() => setVisible(p => ({ ...p, [api.id]: !p[api.id] }))}
                  style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: COLORS.textLight, fontSize: 16 }}
                >
                  {visible[api.id] ? "🙈" : "👁️"}
                </button>
              </div>
              <Button
                onClick={() => handleSave(api.id)}
                variant={saved[api.id] ? "ghost" : "primary"}
                size="md"
                icon={saved[api.id] ? "check" : "key"}
              >
                {saved[api.id] ? "Saved!" : "Save"}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

// ============================================================
// PREMIUM PAGE
// ============================================================
const PremiumPage = ({ user }) => {
  const [showPayModal, setShowPayModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [screenshot, setScreenshot] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const UPI_ID = "yourname@upi"; // .env se aayega
  const UPI_NAME = "Gyan Agent Builder";

  const handleUpgrade = (plan) => {
    setSelectedPlan(plan);
    setShowPayModal(true);
    setSubmitted(false);
    setScreenshot(null);
  };

  const handleUPIClick = () => {
    const amount = selectedPlan?.price;
    const note = `Gyan Agent Builder ${selectedPlan?.name} Plan`;
    const upiLink = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(UPI_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
    window.open(upiLink, "_blank");
  };

  const handleSubmit = () => {
    if (!screenshot) return;
    setSubmitted(true);
  };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textDark }}>Premium Plans</h2>
        <p style={{ margin: "4px 0 0", color: COLORS.textLight, fontSize: 14 }}>अपना plan upgrade करो और ज़्यादा features पाओ</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {PLANS.map(plan => (
          <Card key={plan.id} style={{
            padding: 24, textAlign: "center",
            border: `2px solid ${user.plan === plan.id ? plan.color : COLORS.border}`,
            position: "relative", overflow: "hidden",
          }}>
            {plan.id === "pro" && (
              <div style={{ position: "absolute", top: 12, right: -20, background: "#7C3AED", color: "#fff", fontSize: 10, fontWeight: 700, padding: "4px 28px", transform: "rotate(35deg)" }}>POPULAR</div>
            )}
            <div style={{ fontSize: 32, marginBottom: 8 }}>
              {plan.id === "free" ? "🆓" : plan.id === "starter" ? "🚀" : plan.id === "pro" ? "⚡" : "👑"}
            </div>
            <h3 style={{ margin: "0 0 4px", fontSize: 18, fontWeight: 800, color: plan.color }}>{plan.name}</h3>
            <div style={{ fontSize: 28, fontWeight: 800, color: COLORS.textDark, marginBottom: 4 }}>
              {plan.price === 0 ? "Free" : `₹${plan.price}`}
            </div>
            {plan.price > 0 && <div style={{ fontSize: 12, color: COLORS.textLight, marginBottom: 16 }}>per month</div>}
            <div style={{ marginBottom: 20, marginTop: plan.price === 0 ? 16 : 0 }}>
              {plan.features.map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, textAlign: "left" }}>
                  <Icon name="check" size={14} color={plan.color} />
                  <span style={{ fontSize: 13, color: COLORS.textMid }}>{f}</span>
                </div>
              ))}
            </div>
            {user.plan === plan.id ? (
              <Badge color={plan.color}>Current Plan</Badge>
            ) : plan.id !== "free" ? (
              <Button onClick={() => handleUpgrade(plan)} style={{ width: "100%", justifyContent: "center", background: plan.color }}>
                Upgrade करो
              </Button>
            ) : null}
          </Card>
        ))}
      </div>

      {/* Payment Modal */}
      <Modal open={showPayModal} onClose={() => setShowPayModal(false)} title={`${selectedPlan?.name} Plan - ₹${selectedPlan?.price}/month`}>
        {!submitted ? (
          <>
            <div style={{ background: COLORS.bgMain, borderRadius: 12, padding: 20, marginBottom: 20, textAlign: "center" }}>
              <div style={{ fontSize: 14, color: COLORS.textMid, marginBottom: 8 }}>UPI ID पर payment करो:</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.textDark, letterSpacing: 1 }}>{UPI_ID}</div>
              <div style={{ fontSize: 13, color: COLORS.textLight, marginTop: 4 }}>Amount: ₹{selectedPlan?.price}</div>
            </div>

            <Button onClick={handleUPIClick} icon="upi" style={{ width: "100%", justifyContent: "center", marginBottom: 16, background: "#5C2D91" }}>
              UPI App से Pay करो
            </Button>

            <div style={{ textAlign: "center", fontSize: 13, color: COLORS.textLight, marginBottom: 16 }}>— या PhonePe / GPay से manually करो —</div>

            <div style={{ marginBottom: 16 }}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: COLORS.textMid, marginBottom: 8 }}>
                Payment Screenshot Upload करो: *
              </label>
              <div
                onClick={() => document.getElementById("ss-upload").click()}
                style={{
                  border: `2px dashed ${screenshot ? COLORS.primary : COLORS.border}`,
                  borderRadius: 12, padding: 30, textAlign: "center", cursor: "pointer",
                  background: screenshot ? COLORS.primaryGlow : COLORS.bgMain, transition: "all 0.2s",
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 8 }}>{screenshot ? "✅" : "📸"}</div>
                <div style={{ fontSize: 13, color: screenshot ? COLORS.primary : COLORS.textLight }}>
                  {screenshot ? screenshot.name : "Screenshot यहाँ drop करो या click करो"}
                </div>
                <input id="ss-upload" type="file" accept="image/*" style={{ display: "none" }} onChange={e => setScreenshot(e.target.files[0])} />
              </div>
            </div>

            <Button onClick={handleSubmit} disabled={!screenshot} style={{ width: "100%", justifyContent: "center" }} icon="send">
              Submit करो - Verify होगा 24hrs में
            </Button>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: 20 }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
            <h3 style={{ margin: "0 0 8px", color: COLORS.textDark }}>Screenshot Submit हो गया!</h3>
            <p style={{ color: COLORS.textLight, fontSize: 14, lineHeight: 1.6 }}>
              24 घंटे के अंदर आपका plan activate हो जाएगा।<br/>
              कोई problem हो तो contact करो।
            </p>
            <Button onClick={() => setShowPayModal(false)} style={{ marginTop: 16 }}>ठीक है</Button>
          </div>
        )}
      </Modal>
    </div>
  );
};

// ============================================================
// SETTINGS PAGE
// ============================================================
const SettingsPage = ({ user }) => {
  const [name, setName] = useState(user.name);
  const [upiId, setUpiId] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: COLORS.textDark }}>Settings</h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700, color: COLORS.textDark }}>Profile</h3>
          <Input label="नाम" value={name} onChange={setName} placeholder="आपका नाम" />
          <Input label="Email" value={user.email} onChange={() => {}} placeholder="Email" />
          <Button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }} icon={saved ? "check" : undefined}>
            {saved ? "Saved!" : "Save करो"}
          </Button>
        </Card>

        <Card>
          <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700, color: COLORS.textDark }}>App Info</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "Version", value: "1.0.0" },
              { label: "Plan", value: "Free" },
              { label: "Agents", value: "0/1" },
              { label: "Bots", value: "0/3" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 14px", background: COLORS.bgMain, borderRadius: 10 }}>
                <span style={{ fontSize: 13, color: COLORS.textLight }}>{item.label}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: COLORS.textDark }}>{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
export default function GyanAgentBuilder() {
  const [user, setUser] = useState(null);
  const [active, setActive] = useState("dashboard");
  const [bots, setBots] = useState([]);
  const [agents, setAgents] = useState([]);

  const handleLogin = (u) => setUser(u);
  const handleLogout = () => setUser(null);

  if (!user) return <LoginPage onLogin={handleLogin} />;

  const renderPage = () => {
    switch (active) {
      case "dashboard": return <DashboardPage user={user} setActive={setActive} agents={agents} bots={bots} />;
      case "bots": return <BotBuilder bots={bots} setBots={setBots} />;
      case "agents": return <AgentBuilder agents={agents} setAgents={setAgents} bots={bots} type="agent" />;
      case "swarm": return <AgentBuilder agents={agents} setAgents={setAgents} bots={bots} type="swarm" />;
      case "super": return <AgentBuilder agents={agents} setAgents={setAgents} bots={bots} type="super" />;
      case "deploy": return <DeployPage agents={agents} bots={bots} />;
      case "apikeys": return <ApiKeysPage />;
      case "premium": return <PremiumPage user={user} />;
      case "settings": return <SettingsPage user={user} />;
      default: return <DashboardPage user={user} setActive={setActive} agents={agents} bots={bots} />;
    }
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: COLORS.bgMain, minHeight: "100vh" }}>
      <Sidebar active={active} setActive={setActive} user={user} onLogout={handleLogout} />
      <main style={{ marginLeft: 240, padding: 32, minHeight: "100vh" }}>
        {renderPage()}
      </main>
    </div>
  );
}
