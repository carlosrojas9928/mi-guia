import { useState } from "react";

const tabs = ["🏗️ Arquitectura", "👥 Roles", "💡 Features", "💰 Monetización", "🎓 Aprendizaje", "🗺️ Roadmap"];

const architecture = {
  frontend: {
    title: "Frontend",
    color: "#0ea5e9",
    stack: ["NextJS 14 (App Router)", "TypeScript", "Tailwind CSS", "ShadCN UI", "React Hook Form", "Zustand (estado global)"],
  },
  backend: {
    title: "Backend",
    color: "#8b5cf6",
    stack: ["NestJS", "TypeScript", "JWT + Refresh Tokens", "Prisma ORM", "WebSockets (progreso en tiempo real)", "Stripe SDK"],
  },
  database: {
    title: "Base de Datos",
    color: "#16a34a",
    stack: ["PostgreSQL (principal)", "Redis (caché + sesiones)", "AWS S3 (videos y archivos)", "CloudFront (CDN para videos)"],
  },
  devops: {
    title: "DevOps",
    color: "#f59e0b",
    stack: ["GitHub Actions (CI/CD)", "Railway o Render (backend)", "Vercel (frontend)", "AWS S3 + CloudFront (media)"],
  },
};

const roles = [
  {
    name: "Administrador",
    icon: "🛡️",
    color: "#dc2626",
    perms: [
      "Gestionar todos los usuarios (activar, suspender, eliminar)",
      "Aprobar o rechazar tutores nuevos",
      "Gestionar y crear planes de suscripción",
      "Ver métricas globales: ingresos, usuarios activos, cursos publicados",
      "Gestionar categorías y etiquetas de cursos",
      "Moderar reportes de contenido inapropiado",
      "Configurar métodos de pago y comisiones",
      "Enviar notificaciones o anuncios globales",
      "Acceder a logs y auditoría de la plataforma",
    ],
  },
  {
    name: "Tutor",
    icon: "🎓",
    color: "#0ea5e9",
    perms: [
      "Crear y publicar cursos (sujeto a aprobación)",
      "Subir videos, PDFs, recursos por lección",
      "Definir precio del curso (gratis o de pago)",
      "Ver dashboard con estadísticas de sus cursos",
      "Ver ingresos y estudiantes inscritos",
      "Responder preguntas y comentarios de estudiantes",
      "Emitir certificados de finalización",
      "Gestionar cupones de descuento para sus cursos",
      "Perfil público con carta de presentación y calificación",
    ],
  },
  {
    name: "Estudiante",
    icon: "📚",
    color: "#16a34a",
    perms: [
      "Explorar y buscar cursos por categoría",
      "Ver preview gratuito de lecciones de muestra",
      "Comprar cursos individuales con Stripe",
      "Seguir progreso por lección y módulo",
      "Dejar reseñas y calificaciones a cursos",
      "Descargar certificado al completar el 100%",
      "Lista de deseos (wishlist) de cursos",
      "Historial de compras y facturas",
      "Hacer preguntas en el foro del curso",
    ],
  },
];

const features = [
  {
    category: "🔐 Confianza y Seguridad",
    color: "#dc2626",
    priority: "CRÍTICO",
    items: [
      { name: "Verificación de tutores", desc: "El admin aprueba manualmente cada tutor antes de publicar. Badge de 'Tutor Verificado' visible en su perfil." },
      { name: "Carta de presentación del tutor", desc: "Foto, bio, experiencia, certificaciones y video de presentación. Los estudiantes saben con quién aprenden." },
      { name: "Vista previa gratuita", desc: "Primeras 2-3 lecciones de cada curso accesibles sin pagar. El estudiante prueba antes de comprar." },
      { name: "Política de reembolso", desc: "Reembolso en 7 días si el estudiante no está satisfecho. Genera mucha confianza inicial." },
      { name: "Sistema de reseñas verificadas", desc: "Solo estudiantes que compraron el curso pueden dejar reseña. Evita reseñas falsas." },
      { name: "Rating del tutor", desc: "Promedio de calificaciones de todos sus cursos, visible en su perfil público." },
    ],
  },
  {
    category: "🎬 Experiencia de Aprendizaje",
    color: "#0ea5e9",
    priority: "ALTO",
    items: [
      { name: "Player de video propio", desc: "Reproductor con velocidad ajustable, subtítulos y guardado de posición automático." },
      { name: "Progreso por lección", desc: "Barra de progreso visual. Una lección = completada cuando el estudiante llega al 90% del video." },
      { name: "Notas por lección", desc: "El estudiante puede tomar notas dentro del curso, vinculadas al minuto del video." },
      { name: "Certificado de finalización", desc: "PDF autogenerado con nombre, curso, tutor y fecha. Verificable con un código único." },
      { name: "Foro por curso", desc: "Preguntas y respuestas entre estudiantes y tutor, organizadas por lección." },
      { name: "Recursos descargables", desc: "El tutor puede adjuntar PDFs, código, plantillas por lección." },
    ],
  },
  {
    category: "📊 Dashboard y Analytics",
    color: "#8b5cf6",
    priority: "ALTO",
    items: [
      { name: "Dashboard del tutor", desc: "Ingresos del mes, estudiantes activos, cursos más vistos, tasa de finalización." },
      { name: "Dashboard del admin", desc: "Ingresos totales, nuevos usuarios, cursos publicados, reportes pendientes." },
      { name: "Dashboard del estudiante", desc: "Cursos en progreso, horas aprendidas, certificados obtenidos." },
      { name: "Notificaciones en tiempo real", desc: "Nuevo estudiante inscrito, nueva reseña, pago recibido — via WebSockets." },
    ],
  },
  {
    category: "🔍 Descubrimiento de Cursos",
    color: "#16a34a",
    priority: "MEDIO",
    items: [
      { name: "Búsqueda y filtros", desc: "Por categoría, precio (gratis/pago), calificación, duración, nivel (básico/intermedio/avanzado)." },
      { name: "Cursos destacados", desc: "El admin puede promover cursos en la página principal." },
      { name: "Cursos relacionados", desc: "Al terminar un curso, se sugieren cursos similares del mismo tutor u otros." },
      { name: "Wishlist", desc: "Guardar cursos para comprar después. Notificación cuando baja de precio." },
    ],
  },
];

const monetization = {
  platform: [
    { plan: "Plan Básico", price: "$15.000 COP/mes", courses: "Hasta 3 cursos", students: "Hasta 100 estudiantes", features: ["Soporte por email", "Badge verificado", "Estadísticas básicas"] },
    { plan: "Plan Pro", price: "$35.000 COP/mes", courses: "Hasta 10 cursos", students: "Hasta 500 estudiantes", features: ["Soporte prioritario", "Cupones de descuento", "Estadísticas avanzadas", "Certificados personalizados"] },
    { plan: "Plan Ilimitado", price: "$70.000 COP/mes", courses: "Cursos ilimitados", students: "Estudiantes ilimitados", features: ["Todo lo anterior", "API access", "Branding personalizado", "Gestor de cuenta dedicado"] },
  ],
  extras: [
    "Comisión del 5-10% en cada venta de curso (además del plan) — opcional para empezar",
    "Plan anual con descuento del 20% — mejora el flujo de caja",
    "Cursos patrocinados: tutores pagan para aparecer primero en búsquedas",
    "Plan personalizado para instituciones educativas o empresas",
  ],
};

const learningProjects = [
  { phase: "Fase 1 · React + TypeScript", project: "Landing page de la plataforma", desc: "Página de inicio con hero, sección de planes, testimonios y CTA. Sin backend aún — solo frontend estático.", stack: "React + TypeScript + CSS modules", outcome: "Ya tienes la cara pública de tu plataforma" },
  { phase: "Fase 2 · NextJS + Tailwind + ShadCN", project: "Página de exploración de cursos", desc: "Grid de cursos con filtros, búsqueda y card de curso con rating. Datos mockeados en JSON.", stack: "NextJS + Tailwind + ShadCN", outcome: "La UI principal de tu plataforma toma forma" },
  { phase: "Fase 3 · NodeJS + NestJS", project: "API REST de autenticación y cursos", desc: "Registro, login con JWT, roles (admin/tutor/estudiante), CRUD de cursos y lecciones con PostgreSQL.", stack: "NestJS + Prisma + PostgreSQL + JWT", outcome: "El backend real de tu plataforma funcionando" },
  { phase: "Fase 3b · Material UI", project: "Dashboard del administrador", desc: "Panel con tablas de usuarios, gráficas de ingresos y gestión de cursos pendientes de aprobación.", stack: "React + Material UI + Chart.js", outcome: "Panel admin completo y profesional" },
  { phase: "Fase 4 · AWS", project: "Subida y reproducción de videos", desc: "Videos subidos a S3, servidos por CloudFront. Player propio con progreso guardado en DynamoDB.", stack: "AWS S3 + CloudFront + Lambda", outcome: "El corazón técnico de la plataforma resuelto" },
  { phase: "Fase 4b · GitHub Actions", project: "CI/CD completo de la plataforma", desc: "Pipeline que corre tests, construye y despliega frontend en Vercel y backend en Railway automáticamente.", stack: "GitHub Actions + Vercel + Railway", outcome: "Plataforma en producción con despliegue automático" },
  { phase: "Fase 5 · Proyecto final", project: "Integrar pagos con Stripe", desc: "Checkout para comprar cursos, suscripción de planes para tutores, webhook para confirmar pagos.", stack: "Stripe + NestJS + NextJS", outcome: "Plataforma 100% funcional y monetizable" },
];

const roadmapItems = [
  { month: "Mes 1–2", milestone: "Landing + Auth + Exploración de cursos", done: false },
  { month: "Mes 3–4", milestone: "Backend: API cursos, lecciones, roles y permisos", done: false },
  { month: "Mes 4–5", milestone: "Dashboard admin + tutor (Material UI)", done: false },
  { month: "Mes 5–6", milestone: "Player de video + S3 + progreso del estudiante", done: false },
  { month: "Mes 6–7", milestone: "Sistema de reseñas + foro por curso + certificados", done: false },
  { month: "Mes 7–8", milestone: "Integración Stripe: compra de cursos + planes tutor", done: false },
  { month: "Mes 8–9", milestone: "CI/CD + deploy en producción real", done: false },
  { month: "Mes 9–10", milestone: "Beta privada: invitar tutores y estudiantes reales", done: false },
  { month: "Mes 10–12", milestone: "Ajustes según feedback + lanzamiento público", done: false },
];

export default function ProjectPlan() {
  const [activeTab, setActiveTab] = useState(0);
  const [openFeature, setOpenFeature] = useState(null);
  const [openRole, setOpenRole] = useState(null);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#080d1a", minHeight: "100vh", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #080d1a, #0e1628, #080d1a)", padding: "28px 24px 0", borderBottom: "1px solid #1e2d4a", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-60px", right: "-60px", width: "300px", height: "300px", background: "radial-gradient(circle, #6366f120 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
            <span style={{ fontSize: "11px", letterSpacing: "3px", color: "#6366f1", fontWeight: 700 }}>PROYECTO PROPIO</span>
          </div>
          <h1 style={{ fontSize: "clamp(22px, 4vw, 32px)", fontWeight: 800, margin: "0 0 6px", color: "#f8fafc" }}>
            🎓 EduSaaS — Plataforma de Cursos Online
          </h1>
          <p style={{ fontSize: "13px", color: "#64748b", margin: "0 0 20px", lineHeight: 1.6, maxWidth: "580px" }}>
            Tu proyecto principal. SaaS real con pagos, roles, videos y monetización. Un solo proyecto que demuestra todo tu stack y que puedes convertir en negocio real.
          </p>
          <div style={{ display: "flex", gap: "4px", overflowX: "auto", flexWrap: "wrap" }}>
            {tabs.map((tab, i) => (
              <button key={i} onClick={() => setActiveTab(i)} style={{
                padding: "9px 16px", border: "none", borderRadius: "8px 8px 0 0", cursor: "pointer",
                fontWeight: 700, fontSize: "12px", whiteSpace: "nowrap", transition: "all 0.2s",
                background: activeTab === i ? "#0f172a" : "transparent",
                color: activeTab === i ? "#6366f1" : "#475569",
                borderBottom: activeTab === i ? "3px solid #6366f1" : "3px solid transparent",
              }}>{tab}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "24px" }}>

        {/* TAB 0: Arquitectura */}
        {activeTab === 0 && (
          <div>
            <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px", lineHeight: 1.6 }}>
              Stack 100% alineado con lo que estás aprendiendo. Cada tecnología del roadmap aparece aquí.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px" }}>
              {Object.values(architecture).map((layer, i) => (
                <div key={i} style={{ background: "#0e1628", border: `1px solid ${layer.color}30`, borderRadius: "12px", padding: "18px", borderTop: `3px solid ${layer.color}` }}>
                  <div style={{ fontSize: "13px", fontWeight: 800, color: layer.color, marginBottom: "12px" }}>{layer.title}</div>
                  {layer.stack.map((item, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                      <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: layer.color, flexShrink: 0 }} />
                      <span style={{ fontSize: "12px", color: "#94a3b8" }}>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 1: Roles */}
        {activeTab === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {roles.map((role, i) => {
              const isOpen = openRole === i;
              return (
                <div key={i} style={{ background: "#0e1628", border: `1px solid ${isOpen ? role.color : "#1e2d4a"}`, borderRadius: "12px", overflow: "hidden" }}>
                  <button onClick={() => setOpenRole(isOpen ? null : i)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{ fontSize: "24px" }}>{role.icon}</span>
                      <span style={{ fontSize: "16px", fontWeight: 700, color: role.color }}>{role.name}</span>
                      <span style={{ fontSize: "11px", color: "#475569" }}>{role.perms.length} permisos</span>
                    </div>
                    <span style={{ color: "#334155", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▾</span>
                  </button>
                  {isOpen && (
                    <div style={{ padding: "0 20px 18px", borderTop: "1px solid #1e2d4a" }}>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "14px" }}>
                        {role.perms.map((perm, j) => (
                          <div key={j} style={{ display: "flex", gap: "10px", fontSize: "13px", color: "#cbd5e1", lineHeight: 1.5 }}>
                            <span style={{ color: role.color, flexShrink: 0 }}>✓</span>
                            <span>{perm}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: Features */}
        {activeTab === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {features.map((cat, ci) => (
              <div key={ci} style={{ background: "#0e1628", border: `1px solid #1e2d4a`, borderRadius: "12px", overflow: "hidden" }}>
                <button onClick={() => setOpenFeature(openFeature === ci ? null : ci)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: "15px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ fontSize: "15px", fontWeight: 700, color: "#f1f5f9" }}>{cat.category}</span>
                    <span style={{ fontSize: "9px", fontWeight: 800, padding: "2px 8px", borderRadius: "4px", color: cat.color, background: cat.color + "18" }}>{cat.priority}</span>
                  </div>
                  <span style={{ color: "#334155", transform: openFeature === ci ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▾</span>
                </button>
                {openFeature === ci && (
                  <div style={{ padding: "0 20px 18px", borderTop: "1px solid #1e2d4a" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "10px", marginTop: "14px" }}>
                      {cat.items.map((item, ii) => (
                        <div key={ii} style={{ background: "#080d1a", border: "1px solid #1e2d4a", borderRadius: "8px", padding: "12px 14px" }}>
                          <div style={{ fontSize: "13px", fontWeight: 700, color: cat.color, marginBottom: "5px" }}>{item.name}</div>
                          <div style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.6 }}>{item.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div style={{ background: "#0e1628", border: "1px solid #f59e0b30", borderRadius: "12px", padding: "16px 20px" }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#f59e0b", marginBottom: "10px" }}>💡 Features adicionales que puedes agregar después</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {["Sistema de afiliados: estudiantes que refieren ganan comisión", "App móvil (React Native) para ver cursos offline", "IA: recomendación de cursos según historial del estudiante", "Live sessions: clases en vivo con tutor via WebRTC o integración con Zoom", "Gamificación: puntos, badges y rankings entre estudiantes", "Multi-idioma: español e inglés desde el inicio"].map((f, i) => (
                  <div key={i} style={{ display: "flex", gap: "8px", fontSize: "12px", color: "#94a3b8" }}>
                    <span style={{ color: "#f59e0b" }}>+</span><span>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Monetización */}
        {activeTab === 3 && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "14px", marginBottom: "20px" }}>
              {monetization.platform.map((plan, i) => (
                <div key={i} style={{ background: "#0e1628", border: `1px solid ${i === 1 ? "#6366f1" : "#1e2d4a"}`, borderRadius: "12px", padding: "20px", position: "relative", borderTop: i === 1 ? "3px solid #6366f1" : "1px solid #1e2d4a" }}>
                  {i === 1 && <div style={{ position: "absolute", top: "-10px", left: "50%", transform: "translateX(-50%)", background: "#6366f1", color: "white", fontSize: "9px", fontWeight: 800, padding: "3px 10px", borderRadius: "10px", letterSpacing: "1px" }}>POPULAR</div>}
                  <div style={{ fontSize: "15px", fontWeight: 800, color: "#f1f5f9", marginBottom: "4px" }}>{plan.plan}</div>
                  <div style={{ fontSize: "22px", fontWeight: 800, color: "#6366f1", marginBottom: "12px" }}>{plan.price}</div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "4px" }}>📚 {plan.courses}</div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "12px" }}>👥 {plan.students}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    {plan.features.map((f, j) => (
                      <div key={j} style={{ display: "flex", gap: "6px", fontSize: "11px", color: "#94a3b8" }}>
                        <span style={{ color: "#16a34a" }}>✓</span><span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "#0e1628", border: "1px solid #16a34a30", borderRadius: "12px", padding: "18px" }}>
              <div style={{ fontSize: "13px", fontWeight: 700, color: "#16a34a", marginBottom: "10px" }}>💰 Fuentes adicionales de ingresos</div>
              {monetization.extras.map((e, i) => (
                <div key={i} style={{ display: "flex", gap: "8px", fontSize: "12px", color: "#94a3b8", marginBottom: "7px", lineHeight: 1.5 }}>
                  <span style={{ color: "#16a34a", flexShrink: 0 }}>$</span><span>{e}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Aprendizaje */}
        {activeTab === 4 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "4px", lineHeight: 1.6 }}>
              Cada fase de aprendizaje del roadmap construye una parte real de tu plataforma. Al terminar el roadmap, tienes el proyecto completo.
            </p>
            {learningProjects.map((lp, i) => (
              <div key={i} style={{ background: "#0e1628", border: "1px solid #1e2d4a", borderRadius: "12px", padding: "16px 20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
                  <div>
                    <div style={{ fontSize: "10px", color: "#6366f1", fontWeight: 700, letterSpacing: "1px", marginBottom: "3px" }}>{lp.phase}</div>
                    <div style={{ fontSize: "15px", fontWeight: 700, color: "#f1f5f9" }}>{lp.project}</div>
                  </div>
                  <span style={{ fontSize: "10px", background: "#16a34a18", color: "#4ade80", padding: "3px 10px", borderRadius: "20px", fontWeight: 700, whiteSpace: "nowrap" }}>
                    ✓ {lp.outcome}
                  </span>
                </div>
                <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "8px", lineHeight: 1.6 }}>{lp.desc}</div>
                <div style={{ fontSize: "11px", color: "#6366f1", background: "#6366f118", padding: "4px 10px", borderRadius: "6px", display: "inline-block" }}>
                  🛠 {lp.stack}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: Roadmap */}
        {activeTab === 5 && (
          <div>
            <p style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px", lineHeight: 1.6 }}>
              12 meses para pasar de cero a plataforma en producción con usuarios reales.
            </p>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: "20px", top: "0", bottom: "0", width: "2px", background: "linear-gradient(to bottom, #6366f1, #16a34a)", borderRadius: "2px" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {roadmapItems.map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "20px", alignItems: "flex-start", paddingLeft: "10px" }}>
                    <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: item.done ? "#16a34a" : "#1e2d4a", border: `2px solid ${item.done ? "#16a34a" : "#6366f1"}`, flexShrink: 0, zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", marginTop: "2px" }}>
                      {item.done && <span style={{ fontSize: "10px", color: "white" }}>✓</span>}
                    </div>
                    <div style={{ background: "#0e1628", border: "1px solid #1e2d4a", borderRadius: "10px", padding: "12px 16px", flex: 1 }}>
                      <div style={{ fontSize: "10px", color: "#6366f1", fontWeight: 700, marginBottom: "3px" }}>{item.month}</div>
                      <div style={{ fontSize: "13px", color: "#cbd5e1" }}>{item.milestone}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
