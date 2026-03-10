import { useNavigate } from "react-router-dom";

const guides = [
  {
    path: "/roadmap",
    icon: "🗺️",
    title: "Plan de Aprendizaje",
    desc: "Roadmap de 12 meses para dominar el stack FullStack moderno + inglés B1.",
    color: "#16a34a",
    tag: "12 meses",
  },
  {
    path: "/linkedin",
    icon: "💼",
    title: "LinkedIn desde cero",
    desc: "Guía paso a paso para armar un perfil que los reclutadores tomen en serio.",
    color: "#0a66c2",
    tag: "10 secciones",
  },
  {
    path: "/setup",
    icon: "🛠️",
    title: "Setup del entorno",
    desc: "Todo lo que necesitas instalar antes de escribir la primera línea de KNORIX.",
    color: "#0fccb0",
    tag: "8 pasos",
  },
  {
    path: "/proyecto",
    icon: "🎓",
    title: "Plan del Proyecto KNORIX",
    desc: "Arquitectura, roles, features, monetización y roadmap completo de la plataforma.",
    color: "#6366f1",
    tag: "6 secciones",
  },
  {
    path: "/prototipo",
    icon: "🖥️",
    title: "Prototipo KNORIX",
    desc: "Prototipo navegable completo: Landing, Login, Dashboards de Estudiante, Tutor y Admin.",
    color: "#f0c040",
    tag: "6 pantallas",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      background: "#07080f",
      minHeight: "100vh",
      color: "#e8eaf0",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #07080f, #0e1120)",
        padding: "48px 32px 40px",
        borderBottom: "1px solid #1f2438",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 11, letterSpacing: "3px", color: "#f0c040", fontWeight: 700, marginBottom: 12 }}>
          CARLOS ROJAS · GUÍAS
        </div>
        <h1 style={{
          fontFamily: "Georgia, serif",
          fontSize: "clamp(28px, 5vw, 48px)",
          fontWeight: 900,
          letterSpacing: -2,
          margin: "0 0 12px",
          color: "#f8fafc",
        }}>
          KN<span style={{ color: "#f0c040" }}>O</span>RIX · Hub de Guías
        </h1>
        <p style={{ fontSize: 15, color: "#6b7280", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
          Todas las guías de tu proceso: aprendizaje, LinkedIn, setup y el proyecto KNORIX en un solo lugar.
        </p>
      </div>

      {/* Cards grid */}
      <div style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "40px 24px 60px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 16,
      }}>
        {guides.map((g) => (
          <div
            key={g.path}
            onClick={() => navigate(g.path)}
            style={{
              background: "#0e1120",
              border: `1px solid #1f2438`,
              borderRadius: 14,
              padding: 24,
              cursor: "pointer",
              transition: "all 0.2s",
              borderTop: `3px solid ${g.color}`,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = g.color;
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "#1f2438";
              e.currentTarget.style.borderTopColor = g.color;
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <div style={{ fontSize: 36, marginBottom: 14 }}>{g.icon}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: "#f1f5f9", lineHeight: 1.3 }}>{g.title}</div>
              <span style={{
                fontSize: 9, fontWeight: 700, padding: "2px 8px", borderRadius: 20,
                color: g.color, background: g.color + "18", flexShrink: 0, marginLeft: 8,
              }}>{g.tag}</span>
            </div>
            <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6 }}>{g.desc}</div>
            <div style={{ marginTop: 16, fontSize: 12, color: g.color, fontWeight: 700 }}>
              Abrir guía →
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "0 0 32px", fontSize: 12, color: "#374151" }}>
        KNORIX · Construyendo el futuro paso a paso 🚀
      </div>
    </div>
  );
}