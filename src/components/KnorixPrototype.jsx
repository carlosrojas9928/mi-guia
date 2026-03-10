import { useState } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────
const C = {
  ink:       "#07080f",
  surface:   "#0e1120",
  card:      "#141726",
  border:    "#1f2438",
  gold:      "#f0c040",
  goldDim:   "#f0c04018",
  teal:      "#12d4b0",
  tealDim:   "#12d4b015",
  muted:     "#6b7280",
  text:      "#e8eaf0",
  textSoft:  "#9ca3af",
  danger:    "#f87171",
  success:   "#4ade80",
  purple:    "#a78bfa",
};

// ─── SHARED COMPONENTS ───────────────────────────────────────────
const Logo = ({ size = 18 }) => (
  <span style={{ fontFamily: "Georgia, serif", fontWeight: 900, fontSize: size, letterSpacing: "-0.5px", color: C.text }}>
    KN<span style={{ color: C.gold }}>O</span>RIX
  </span>
);

const Badge = ({ children, color = C.teal }) => (
  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase",
    color, background: color + "18", padding: "2px 8px", borderRadius: 20 }}>
    {children}
  </span>
);

const Btn = ({ children, onClick, variant = "primary", style: s = {} }) => {
  const styles = {
    primary:  { background: C.gold, color: C.ink, border: "none" },
    ghost:    { background: "transparent", color: C.text, border: `1px solid ${C.border}` },
    teal:     { background: C.teal, color: C.ink, border: "none" },
    danger:   { background: C.danger + "20", color: C.danger, border: `1px solid ${C.danger}40` },
    success:  { background: C.success + "20", color: C.success, border: `1px solid ${C.success}40` },
  };
  return (
    <button onClick={onClick} style={{
      padding: "9px 20px", borderRadius: 8, fontWeight: 700, fontSize: 13,
      cursor: "pointer", fontFamily: "inherit", transition: "opacity 0.15s",
      ...styles[variant], ...s,
    }}
    onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
    >{children}</button>
  );
};

const Card = ({ children, style: s = {}, onClick }) => (
  <div onClick={onClick} style={{
    background: C.card, border: `1px solid ${C.border}`,
    borderRadius: 14, padding: 20, ...s,
    cursor: onClick ? "pointer" : "default",
    transition: "border-color 0.2s",
  }}
  onMouseEnter={e => onClick && (e.currentTarget.style.borderColor = C.gold + "60")}
  onMouseLeave={e => onClick && (e.currentTarget.style.borderColor = C.border)}
  >{children}</div>
);

const Stat = ({ label, value, color = C.gold }) => (
  <div style={{ textAlign: "center" }}>
    <div style={{ fontFamily: "Georgia, serif", fontSize: 28, fontWeight: 900, color }}>{value}</div>
    <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>{label}</div>
  </div>
);

const Avatar = ({ name, size = 32, color = C.gold }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: color + "30",
    border: `2px solid ${color}50`, display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: size * 0.38, fontWeight: 800, color, flexShrink: 0 }}>
    {name[0].toUpperCase()}
  </div>
);

const Stars = ({ n = 5 }) => (
  <span style={{ color: C.gold, fontSize: 12 }}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>
);

const Input = ({ label, type = "text", placeholder }) => (
  <div style={{ marginBottom: 16 }}>
    <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textSoft, marginBottom: 6 }}>{label}</label>
    <input type={type} placeholder={placeholder} style={{
      width: "100%", padding: "10px 14px", background: C.surface, border: `1px solid ${C.border}`,
      borderRadius: 8, color: C.text, fontSize: 14, fontFamily: "inherit", outline: "none",
      boxSizing: "border-box",
    }} />
  </div>
);

// Sidebar nav item
const NavItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} style={{
    display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
    borderRadius: 8, cursor: "pointer", marginBottom: 2,
    background: active ? C.goldDim : "transparent",
    color: active ? C.gold : C.muted,
    fontWeight: active ? 700 : 400, fontSize: 13,
    transition: "all 0.15s",
  }}
  onMouseEnter={e => !active && (e.currentTarget.style.background = C.border)}
  onMouseLeave={e => !active && (e.currentTarget.style.background = "transparent")}
  >
    <span style={{ fontSize: 16 }}>{icon}</span>
    {label}
  </div>
);

// Progress bar
const Progress = ({ pct, color = C.teal }) => (
  <div style={{ height: 5, background: C.border, borderRadius: 3, overflow: "hidden" }}>
    <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 3, transition: "width 0.4s" }} />
  </div>
);

// ─── SCREEN: LANDING ─────────────────────────────────────────────
function Landing({ nav }) {
  return (
    <div style={{ background: C.ink, minHeight: "100vh", color: C.text, fontFamily: "system-ui, sans-serif" }}>
      {/* Nav */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "18px 48px", borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0,
        background: C.ink + "ee", backdropFilter: "blur(12px)", zIndex: 50 }}>
        <Logo size={22} />
        <div style={{ display: "flex", gap: 28, fontSize: 13, color: C.muted }}>
          {["Explorar", "Para Tutores", "Planes"].map(l => (
            <span key={l} style={{ cursor: "pointer" }}>{l}</span>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <Btn variant="ghost" onClick={() => nav("login")}>Ingresar</Btn>
          <Btn variant="primary" onClick={() => nav("register")}>Comenzar gratis</Btn>
        </div>
      </div>

      {/* Hero */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 48px 60px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        <div>
          <Badge color={C.teal}>Plataforma verificada</Badge>
          <h1 style={{ fontFamily: "Georgia, serif", fontSize: "clamp(36px,5vw,60px)", fontWeight: 900,
            lineHeight: 1.05, letterSpacing: -2, margin: "20px 0 18px" }}>
            Aprende.<br />Enseña.<br /><span style={{ color: C.gold }}>Crece.</span>
          </h1>
          <p style={{ fontSize: 16, color: C.muted, lineHeight: 1.7, marginBottom: 32, maxWidth: 420 }}>
            KNORIX conecta tutores verificados con estudiantes. Sin estafas, con resultados reales y certificados verificables.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Btn variant="primary" onClick={() => nav("register")} style={{ padding: "13px 32px", fontSize: 15 }}>Explorar cursos</Btn>
            <Btn variant="ghost" onClick={() => nav("register")} style={{ padding: "13px 32px", fontSize: 15 }}>Quiero enseñar →</Btn>
          </div>
          <div style={{ display: "flex", gap: 36, marginTop: 36, paddingTop: 24, borderTop: `1px solid ${C.border}` }}>
            {[["2.4K+","Estudiantes"],["180+","Tutores"],["4.9★","Calificación"]].map(([v,l]) => (
              <div key={l}>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 900, color: C.teal }}>{v}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating cards */}
        <div style={{ position: "relative", height: 400 }}>
          <Card style={{ position: "absolute", top: 0, left: 0, width: 260 }}>
            <Badge color={C.gold}>Curso destacado</Badge>
            <div style={{ fontWeight: 700, fontSize: 15, marginTop: 8, marginBottom: 6 }}>React + TypeScript desde cero</div>
            <Stars n={5} />
            <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>Por Ana García · 42 lecciones</div>
            <Progress pct={65} />
            <div style={{ fontSize: 10, color: C.muted, marginTop: 4 }}>65% completado</div>
          </Card>
          <Card style={{ position: "absolute", top: 150, right: 0, width: 220, background: C.gold, border: "none", transform: "rotate(2deg)" }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: C.ink + "80", marginBottom: 4 }}>TUTOR VERIFICADO</div>
            <div style={{ fontFamily: "Georgia, serif", fontWeight: 900, fontSize: 16, color: C.ink }}>Carlos M.</div>
            <div style={{ fontSize: 11, color: C.ink + "90", marginTop: 4 }}>⭐ 4.97 · 320 estudiantes</div>
            <div style={{ marginTop: 8, fontSize: 11, fontWeight: 700, color: C.ink }}>8 cursos publicados</div>
          </Card>
          <Card style={{ position: "absolute", bottom: 0, right: 20, width: 240 }}>
            <div style={{ fontSize: 10, color: C.muted, marginBottom: 6 }}>NUEVO CURSO</div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>NestJS API REST profesional</div>
            <Stars n={4} />
            <div style={{ fontSize: 12, color: C.gold, fontWeight: 700, marginTop: 8 }}>$49.000 COP</div>
            <Btn variant="primary" style={{ width: "100%", marginTop: 10, textAlign: "center" }} onClick={() => nav("register")}>Inscribirme</Btn>
          </Card>
        </div>
      </div>

      {/* Trust strip */}
      <div style={{ borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, padding: "20px 48px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 32, flexWrap: "wrap", justifyContent: "center" }}>
          {["🛡️ Tutores verificados","👁️ Preview gratuito","↩️ Garantía 7 días","⭐ Reseñas reales","📜 Certificados verificables"].map(t => (
            <span key={t} style={{ fontSize: 13, color: C.muted }}>{t}</span>
          ))}
        </div>
      </div>

      {/* Plans */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 48px" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Badge color={C.gold}>Planes para tutores</Badge>
          <h2 style={{ fontFamily: "Georgia, serif", fontSize: 36, fontWeight: 900, letterSpacing: -1, margin: "12px 0 8px" }}>Invierte en tu audiencia</h2>
          <p style={{ color: C.muted, fontSize: 14 }}>Paga por el plan. Quédate con tus ganancias.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {[
            { name: "Básico", price: "$15K", mo: "COP/mes", features: ["3 cursos", "100 estudiantes", "Soporte email", "Badge verificado"], featured: false },
            { name: "Pro", price: "$35K", mo: "COP/mes", features: ["10 cursos", "500 estudiantes", "Cupones descuento", "Estadísticas avanzadas", "Soporte prioritario"], featured: true },
            { name: "Ilimitado", price: "$70K", mo: "COP/mes", features: ["Cursos ilimitados", "Sin límite estudiantes", "API access", "Branding propio", "Gestor dedicado"], featured: false },
          ].map(p => (
            <Card key={p.name} style={{ background: p.featured ? "#13151f" : C.card, border: p.featured ? `1px solid ${C.gold}` : `1px solid ${C.border}`, textAlign: "center", padding: 28, position: "relative" }}>
              {p.featured && <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", background: C.gold, color: C.ink, fontSize: 9, fontWeight: 800, padding: "3px 12px", borderRadius: 20 }}>POPULAR</div>}
              <div style={{ fontFamily: "Georgia, serif", fontWeight: 900, fontSize: 18, marginBottom: 4 }}>{p.name}</div>
              <div style={{ fontFamily: "Georgia, serif", fontSize: 36, fontWeight: 900, color: C.gold }}>{p.price}</div>
              <div style={{ fontSize: 11, color: C.muted, marginBottom: 20 }}>{p.mo}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24, textAlign: "left" }}>
                {p.features.map(f => <div key={f} style={{ fontSize: 12, color: C.textSoft, display: "flex", gap: 8 }}><span style={{ color: C.teal }}>✓</span>{f}</div>)}
              </div>
              <Btn variant={p.featured ? "primary" : "ghost"} style={{ width: "100%" }} onClick={() => nav("register")}>Empezar con {p.name}</Btn>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN: LOGIN / REGISTER ────────────────────────────────────
function Auth({ nav, mode = "login" }) {
  const [tab, setTab] = useState(mode);
  const [role, setRole] = useState("estudiante");

  return (
    <div style={{ background: C.ink, minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ position: "absolute", top: 20, left: 24 }}>
        <span style={{ cursor: "pointer", color: C.muted, fontSize: 13 }} onClick={() => nav("landing")}>← Volver</span>
      </div>
      <div style={{ width: "100%", maxWidth: 420, padding: 24 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Logo size={26} />
          <p style={{ color: C.muted, fontSize: 13, marginTop: 8 }}>La plataforma donde el conocimiento tiene valor</p>
        </div>
        <Card>
          {/* Tabs */}
          <div style={{ display: "flex", background: C.surface, borderRadius: 8, padding: 4, marginBottom: 24 }}>
            {[["login","Ingresar"],["register","Registrarse"]].map(([t, l]) => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: "8px", border: "none", borderRadius: 6, cursor: "pointer",
                fontWeight: 700, fontSize: 13, fontFamily: "inherit",
                background: tab === t ? C.gold : "transparent",
                color: tab === t ? C.ink : C.muted,
                transition: "all 0.2s",
              }}>{l}</button>
            ))}
          </div>

          {tab === "login" ? (
            <>
              <Input label="Correo electrónico" type="email" placeholder="carlos@ejemplo.com" />
              <Input label="Contraseña" type="password" placeholder="••••••••" />
              <div style={{ textAlign: "right", marginBottom: 16 }}>
                <span style={{ fontSize: 12, color: C.teal, cursor: "pointer" }}>¿Olvidaste tu contraseña?</span>
              </div>
              <Btn variant="primary" style={{ width: "100%", padding: "12px", fontSize: 15 }} onClick={() => nav("student-dashboard")}>
                Ingresar
              </Btn>
              <div style={{ display: "flex", gap: 8, alignItems: "center", margin: "16px 0" }}>
                <div style={{ flex: 1, height: 1, background: C.border }} />
                <span style={{ fontSize: 11, color: C.muted }}>o continúa con</span>
                <div style={{ flex: 1, height: 1, background: C.border }} />
              </div>
              <Btn variant="ghost" style={{ width: "100%", padding: "10px" }}>🔵 Continuar con Google</Btn>
            </>
          ) : (
            <>
              {/* Role selector */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.textSoft, marginBottom: 8 }}>Quiero registrarme como</div>
                <div style={{ display: "flex", gap: 8 }}>
                  {[["estudiante","📚 Estudiante"],["tutor","🎓 Tutor"]].map(([r, l]) => (
                    <button key={r} onClick={() => setRole(r)} style={{
                      flex: 1, padding: "10px", border: `1px solid ${role === r ? C.gold : C.border}`,
                      borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 13, fontFamily: "inherit",
                      background: role === r ? C.goldDim : "transparent",
                      color: role === r ? C.gold : C.muted,
                      transition: "all 0.2s",
                    }}>{l}</button>
                  ))}
                </div>
              </div>
              <Input label="Nombre completo" placeholder="Carlos Rojas" />
              <Input label="Correo electrónico" type="email" placeholder="carlos@ejemplo.com" />
              <Input label="Contraseña" type="password" placeholder="Mínimo 8 caracteres" />
              {role === "tutor" && (
                <div style={{ background: C.tealDim, border: `1px solid ${C.teal}30`, borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 12, color: C.teal, lineHeight: 1.6 }}>
                  📋 Como tutor, tu perfil será revisado por el equipo KNORIX antes de publicar cursos.
                </div>
              )}
              <Btn variant="primary" style={{ width: "100%", padding: "12px", fontSize: 15 }}
                onClick={() => nav(role === "tutor" ? "tutor-dashboard" : "student-dashboard")}>
                Crear cuenta gratis
              </Btn>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}

// ─── SCREEN: STUDENT DASHBOARD ───────────────────────────────────
function StudentDashboard({ nav }) {
  const [active, setActive] = useState("inicio");
  const courses = [
    { title: "React + TypeScript", tutor: "Ana García", pct: 65, lessons: 42, color: C.teal },
    { title: "NestJS API REST", tutor: "Miguel López", pct: 30, lessons: 28, color: C.purple },
    { title: "PostgreSQL Avanzado", tutor: "Laura Ruiz", pct: 10, lessons: 18, color: C.gold },
  ];

  return (
    <div style={{ display: "flex", background: C.ink, minHeight: "100vh", fontFamily: "system-ui, sans-serif", color: C.text }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: C.surface, borderRight: `1px solid ${C.border}`, padding: "20px 12px", flexShrink: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: 28, paddingLeft: 8 }}><Logo size={18} /></div>
        {[["inicio","🏠","Mi aprendizaje"],["explorar","🔍","Explorar cursos"],["mis-cursos","📚","Mis cursos"],["certificados","🏆","Certificados"],["wishlist","❤️","Lista de deseos"]].map(([id, icon, label]) => (
          <NavItem key={id} icon={icon} label={label} active={active === id} onClick={() => setActive(id)} />
        ))}
        <div style={{ marginTop: "auto", borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
          <NavItem icon="⚙️" label="Configuración" active={false} onClick={() => {}} />
          <NavItem icon="🚪" label="Cerrar sesión" active={false} onClick={() => nav("landing")} />
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {/* Header */}
        <div style={{ padding: "20px 32px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>¡Hola, Carlos! 👋</div>
            <div style={{ fontSize: 13, color: C.muted }}>Sigues avanzando. No pares ahora.</div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <span style={{ fontSize: 20 }}>🔔</span>
              <span style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, background: C.gold, borderRadius: "50%" }} />
            </div>
            <Avatar name="Carlos" size={36} />
          </div>
        </div>

        <div style={{ padding: "28px 32px" }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 28 }}>
            {[["📚","3","Cursos activos",C.teal],["⏱️","24h","Horas aprendidas",C.gold],["🏆","1","Certificados",C.purple],["🔥","12","Días seguidos",C.danger]].map(([icon, val, label, color]) => (
              <Card key={label}>
                <div style={{ fontSize: 22 }}>{icon}</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 26, fontWeight: 900, color, marginTop: 4 }}>{val}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{label}</div>
              </Card>
            ))}
          </div>

          {/* Continue learning */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 14 }}>Continuar aprendiendo</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {courses.map(c => (
                <Card key={c.title} onClick={() => nav("course")} style={{ display: "flex", gap: 16, alignItems: "center", cursor: "pointer" }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: c.color + "20", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>📘</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{c.title}</div>
                    <div style={{ fontSize: 11, color: C.muted, marginBottom: 6 }}>Por {c.tutor} · {c.lessons} lecciones</div>
                    <Progress pct={c.pct} color={c.color} />
                    <div style={{ fontSize: 10, color: C.muted, marginTop: 3 }}>{c.pct}% completado</div>
                  </div>
                  <Btn variant="ghost" style={{ padding: "6px 14px", fontSize: 12 }}>Continuar →</Btn>
                </Card>
              ))}
            </div>
          </div>

          {/* Recommended */}
          <div>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 14 }}>Recomendados para ti</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
              {[
                { title: "NextJS 14 completo", tutor: "Luis Vargas", price: "$39.000", rating: 5, students: 142 },
                { title: "Tailwind CSS pro", tutor: "María Ruiz", price: "Gratis", rating: 4, students: 89 },
                { title: "AWS para developers", tutor: "Juan Mora", price: "$59.000", rating: 5, students: 203 },
              ].map(c => (
                <Card key={c.title} onClick={() => nav("course")} style={{ cursor: "pointer" }}>
                  <div style={{ height: 80, background: `linear-gradient(135deg, ${C.border}, ${C.surface})`, borderRadius: 8, marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>🎓</div>
                  <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{c.title}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 6 }}>Por {c.tutor}</div>
                  <Stars n={c.rating} />
                  <div style={{ fontSize: 11, color: C.muted }}>{c.students} estudiantes</div>
                  <div style={{ marginTop: 10, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 800, color: c.price === "Gratis" ? C.teal : C.gold, fontSize: 14 }}>{c.price}</span>
                    <Btn variant="ghost" style={{ padding: "5px 12px", fontSize: 11 }}>Ver curso</Btn>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN: COURSE PAGE ─────────────────────────────────────────
function CoursePage({ nav }) {
  const [activeLesson, setActiveLesson] = useState(0);
  const lessons = [
    { title: "Introducción al curso", duration: "5:20", done: true },
    { title: "Configuración del entorno", duration: "12:40", done: true },
    { title: "Primeros componentes", duration: "18:30", done: false, active: true },
    { title: "Props y TypeScript", duration: "22:10", done: false },
    { title: "Hooks: useState", duration: "25:00", done: false },
    { title: "Hooks: useEffect", duration: "20:15", done: false },
    { title: "Context API", duration: "28:00", done: false },
    { title: "Proyecto final", duration: "45:00", done: false },
  ];

  return (
    <div style={{ display: "flex", background: C.ink, minHeight: "100vh", fontFamily: "system-ui, sans-serif", color: C.text }}>
      {/* Sidebar */}
      <div style={{ width: 300, background: C.surface, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", flexShrink: 0 }}>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${C.border}`, display: "flex", gap: 10, alignItems: "center", cursor: "pointer" }} onClick={() => nav("student-dashboard")}>
          <span style={{ color: C.muted, fontSize: 18 }}>←</span>
          <Logo size={16} />
        </div>
        <div style={{ padding: "16px 20px", borderBottom: `1px solid ${C.border}` }}>
          <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 4 }}>React + TypeScript desde cero</div>
          <Progress pct={65} />
          <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>65% · 27 de 42 lecciones</div>
        </div>
        <div style={{ overflowY: "auto", flex: 1 }}>
          {lessons.map((l, i) => (
            <div key={i} onClick={() => setActiveLesson(i)} style={{
              padding: "12px 20px", borderBottom: `1px solid ${C.border}`, cursor: "pointer",
              background: activeLesson === i ? C.goldDim : "transparent",
              display: "flex", gap: 12, alignItems: "center",
              transition: "background 0.15s",
            }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", flexShrink: 0,
                background: l.done ? C.teal : activeLesson === i ? C.gold : C.border,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800,
                color: l.done || activeLesson === i ? C.ink : C.muted }}>
                {l.done ? "✓" : i + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: activeLesson === i ? 700 : 400, color: activeLesson === i ? C.gold : C.text }}>{l.title}</div>
                <div style={{ fontSize: 10, color: C.muted }}>⏱ {l.duration}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Video */}
        <div style={{ background: "#000", aspectRatio: "16/9", maxHeight: 400, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64, marginBottom: 12 }}>▶️</div>
            <div style={{ color: "#fff", fontSize: 14, opacity: 0.7 }}>{lessons[activeLesson]?.title}</div>
          </div>
          {/* Controls */}
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "12px 20px", background: "linear-gradient(transparent, #000a)" }}>
            <div style={{ height: 4, background: "#ffffff30", borderRadius: 2, marginBottom: 10, overflow: "hidden" }}>
              <div style={{ height: "100%", width: "42%", background: C.gold, borderRadius: 2 }} />
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <span style={{ color: "#fff", fontSize: 18, cursor: "pointer" }}>⏮</span>
              <span style={{ color: "#fff", fontSize: 22, cursor: "pointer" }}>⏸</span>
              <span style={{ color: "#fff", fontSize: 18, cursor: "pointer" }}>⏭</span>
              <span style={{ color: "#ffffff70", fontSize: 12 }}>8:32 / 18:30</span>
              <div style={{ marginLeft: "auto", display: "flex", gap: 12 }}>
                <span style={{ color: "#fff", fontSize: 12, cursor: "pointer" }}>1x</span>
                <span style={{ color: "#fff", fontSize: 16, cursor: "pointer" }}>⛶</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: "24px 32px", overflowY: "auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>{lessons[activeLesson]?.title}</h2>
              <div style={{ display: "flex", gap: 8 }}>
                <Badge color={C.teal}>Lección {activeLesson + 1}</Badge>
                <Badge color={C.muted}>⏱ {lessons[activeLesson]?.duration}</Badge>
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn variant="ghost" style={{ fontSize: 12, padding: "7px 14px" }}>📝 Notas</Btn>
              <Btn variant="teal" style={{ fontSize: 12, padding: "7px 14px" }} onClick={() => setActiveLesson(Math.min(activeLesson + 1, lessons.length - 1))}>
                Marcar completa ✓
              </Btn>
            </div>
          </div>

          <Card style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>📎 Recursos de esta lección</div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["codigo-base.zip","slides.pdf","ejercicios.md"].map(r => (
                <span key={r} style={{ fontSize: 12, color: C.teal, background: C.tealDim, padding: "4px 10px", borderRadius: 6, cursor: "pointer" }}>⬇ {r}</span>
              ))}
            </div>
          </Card>

          {/* Tutor info */}
          <Card style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <Avatar name="Ana" size={44} color={C.teal} />
            <div>
              <div style={{ fontWeight: 700 }}>Ana García</div>
              <Stars n={5} />
              <div style={{ fontSize: 12, color: C.muted }}>Senior Frontend Developer · 8 cursos en KNORIX</div>
            </div>
            <Btn variant="ghost" style={{ marginLeft: "auto", fontSize: 12, padding: "6px 14px" }}>Ver perfil</Btn>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN: TUTOR DASHBOARD ─────────────────────────────────────
function TutorDashboard({ nav }) {
  const [active, setActive] = useState("inicio");
  return (
    <div style={{ display: "flex", background: C.ink, minHeight: "100vh", fontFamily: "system-ui, sans-serif", color: C.text }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: C.surface, borderRight: `1px solid ${C.border}`, padding: "20px 12px", flexShrink: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: 28, paddingLeft: 8 }}><Logo size={18} /></div>
        <div style={{ marginBottom: 12, paddingLeft: 8 }}>
          <Badge color={C.teal}>Tutor Verificado ✓</Badge>
        </div>
        {[["inicio","📊","Dashboard"],["cursos","🎓","Mis cursos"],["nuevo","➕","Nuevo curso"],["estudiantes","👥","Estudiantes"],["ingresos","💰","Ingresos"],["perfil","👤","Mi perfil"]].map(([id, icon, label]) => (
          <NavItem key={id} icon={icon} label={label} active={active === id} onClick={() => setActive(id)} />
        ))}
        <div style={{ marginTop: "auto", borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
          <NavItem icon="🚪" label="Cerrar sesión" active={false} onClick={() => nav("landing")} />
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ padding: "20px 32px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Dashboard del Tutor</div>
            <div style={{ fontSize: 13, color: C.muted }}>Resumen de tu actividad este mes</div>
          </div>
          <Btn variant="primary" onClick={() => {}}>+ Nuevo curso</Btn>
        </div>

        <div style={{ padding: "28px 32px" }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 28 }}>
            {[["💰","$312.000","Ingresos mes",C.gold],["👥","142","Estudiantes activos",C.teal],["🎓","8","Cursos publicados",C.purple],["⭐","4.97","Calificación media",C.gold]].map(([icon, val, label, color]) => (
              <Card key={label}>
                <div style={{ fontSize: 22 }}>{icon}</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 24, fontWeight: 900, color, marginTop: 4 }}>{val}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{label}</div>
              </Card>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20, marginBottom: 28 }}>
            {/* Courses */}
            <Card>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 14 }}>Mis cursos</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { title: "React + TypeScript", students: 64, income: "$128.000", rating: 5, status: "Publicado" },
                  { title: "NestJS API REST", students: 48, income: "$96.000", rating: 4, status: "Publicado" },
                  { title: "NextJS 14 completo", students: 30, income: "$88.000", rating: 5, status: "Publicado" },
                  { title: "Docker para devs", students: 0, income: "$0", rating: 0, status: "Borrador" },
                ].map(c => (
                  <div key={c.title} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 14px", background: C.surface, borderRadius: 8, cursor: "pointer" }}>
                    <div style={{ fontSize: 22 }}>🎓</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{c.title}</div>
                      <div style={{ fontSize: 11, color: C.muted }}>{c.students} estudiantes · {c.income}</div>
                    </div>
                    <Badge color={c.status === "Publicado" ? C.teal : C.muted}>{c.status}</Badge>
                  </div>
                ))}
              </div>
            </Card>

            {/* Activity */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <Card>
                <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 12 }}>Actividad reciente</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    ["👤","Nuevo estudiante en React + TS","Hace 2h"],
                    ["⭐","Reseña 5★ recibida","Hace 5h"],
                    ["💰","Pago recibido $49.000","Hace 1d"],
                    ["💬","Nueva pregunta en foro","Hace 1d"],
                  ].map(([icon, text, time]) => (
                    <div key={text} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ fontSize: 16 }}>{icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12 }}>{text}</div>
                        <div style={{ fontSize: 10, color: C.muted }}>{time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card>
                <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 12 }}>Tu plan activo</div>
                <Badge color={C.gold}>Plan Pro</Badge>
                <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>8/10 cursos · 142/500 estudiantes</div>
                <Progress pct={28} color={C.gold} />
                <Btn variant="ghost" style={{ width: "100%", marginTop: 12, fontSize: 12 }}>Mejorar plan</Btn>
              </Card>
            </div>
          </div>

          {/* Reviews */}
          <Card>
            <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 14 }}>Últimas reseñas</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12 }}>
              {[
                { name: "María P.", course: "React + TS", stars: 5, comment: "Excelente curso, muy claro y práctico." },
                { name: "Luis R.", course: "NestJS", stars: 5, comment: "El mejor curso de NestJS que he visto." },
                { name: "Sofía M.", course: "React + TS", stars: 4, comment: "Muy bueno, podría tener más ejercicios." },
              ].map(r => (
                <div key={r.name} style={{ background: C.surface, borderRadius: 10, padding: 14 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                    <Avatar name={r.name} size={28} color={C.teal} />
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700 }}>{r.name}</div>
                      <div style={{ fontSize: 10, color: C.muted }}>{r.course}</div>
                    </div>
                  </div>
                  <Stars n={r.stars} />
                  <div style={{ fontSize: 12, color: C.textSoft, marginTop: 6, lineHeight: 1.5 }}>"{r.comment}"</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN: ADMIN DASHBOARD ─────────────────────────────────────
function AdminDashboard({ nav }) {
  const [active, setActive] = useState("inicio");
  return (
    <div style={{ display: "flex", background: C.ink, minHeight: "100vh", fontFamily: "system-ui, sans-serif", color: C.text }}>
      {/* Sidebar */}
      <div style={{ width: 220, background: C.surface, borderRight: `1px solid ${C.border}`, padding: "20px 12px", flexShrink: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ marginBottom: 12, paddingLeft: 8 }}><Logo size={18} /></div>
        <div style={{ marginBottom: 20, paddingLeft: 8 }}><Badge color={C.danger}>Admin</Badge></div>
        {[["inicio","📊","Dashboard"],["tutores","🎓","Tutores"],["estudiantes","👥","Estudiantes"],["cursos","📚","Cursos"],["planes","💳","Planes"],["pagos","💰","Pagos"],["reportes","🚩","Reportes"],["config","⚙️","Configuración"]].map(([id, icon, label]) => (
          <NavItem key={id} icon={icon} label={label} active={active === id} onClick={() => setActive(id)} />
        ))}
        <div style={{ marginTop: "auto", borderTop: `1px solid ${C.border}`, paddingTop: 12 }}>
          <NavItem icon="🚪" label="Cerrar sesión" active={false} onClick={() => nav("landing")} />
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ padding: "20px 32px", borderBottom: `1px solid ${C.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Panel de Administración</div>
            <div style={{ fontSize: 13, color: C.muted }}>Vista global de KNORIX · Marzo 2025</div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn variant="ghost" style={{ fontSize: 12 }}>📥 Exportar reporte</Btn>
            <Avatar name="A" size={36} color={C.danger} />
          </div>
        </div>

        <div style={{ padding: "28px 32px" }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 12, marginBottom: 28 }}>
            {[["💰","$2.4M","Ingresos totales",C.gold],["👥","2.4K","Estudiantes",C.teal],["🎓","180","Tutores",C.purple],["📚","340","Cursos",C.teal],["🚩","3","Reportes pendientes",C.danger]].map(([icon, val, label, color]) => (
              <Card key={label} style={{ textAlign: "center", padding: 16 }}>
                <div style={{ fontSize: 20 }}>{icon}</div>
                <div style={{ fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 900, color, marginTop: 4 }}>{val}</div>
                <div style={{ fontSize: 10, color: C.muted }}>{label}</div>
              </Card>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20, marginBottom: 20 }}>
            {/* Pending tutors */}
            <Card>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 14, display: "flex", justifyContent: "space-between" }}>
                <span>Tutores pendientes de aprobación</span>
                <Badge color={C.gold}>3 nuevos</Badge>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { name: "Carlos Rojas", specialty: "FullStack JS", date: "Hoy" },
                  { name: "Valentina Cruz", specialty: "UX/UI Design", date: "Ayer" },
                  { name: "Andrés Mora", specialty: "Python & ML", date: "Hace 2d" },
                ].map(t => (
                  <div key={t.name} style={{ display: "flex", gap: 12, alignItems: "center", padding: "10px 14px", background: C.surface, borderRadius: 8 }}>
                    <Avatar name={t.name} size={34} color={C.purple} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{t.name}</div>
                      <div style={{ fontSize: 11, color: C.muted }}>{t.specialty} · {t.date}</div>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <Btn variant="success" style={{ padding: "5px 12px", fontSize: 11 }}>✓</Btn>
                      <Btn variant="danger" style={{ padding: "5px 12px", fontSize: 11 }}>✕</Btn>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent activity */}
            <Card>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 14 }}>Actividad reciente</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  ["🟢","Nuevo tutor verificado: Ana G.","Hace 1h"],
                  ["💰","Pago de plan Pro recibido","Hace 2h"],
                  ["📚","Nuevo curso publicado","Hace 3h"],
                  ["🚩","Reporte de contenido recibido","Hace 5h"],
                  ["👥","50 nuevos estudiantes hoy","Hace 6h"],
                  ["💳","Plan actualizado a Ilimitado","Hace 8h"],
                ].map(([icon, text, time]) => (
                  <div key={text} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 14 }}>{icon}</span>
                    <div style={{ flex: 1, fontSize: 12 }}>{text}</div>
                    <span style={{ fontSize: 10, color: C.muted, flexShrink: 0 }}>{time}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Revenue chart mockup + top courses */}
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20 }}>
            <Card>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 14 }}>Ingresos por mes</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120 }}>
                {[40, 65, 45, 80, 70, 95, 100, 85, 110, 90, 120, 115].map((h, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                    <div style={{ width: "100%", background: i === 11 ? C.gold : C.teal + "60", borderRadius: "4px 4px 0 0", height: `${h}%`, transition: "height 0.3s" }} />
                    <div style={{ fontSize: 8, color: C.muted }}>
                      {["E","F","M","A","M","J","J","A","S","O","N","D"][i]}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 14 }}>Top cursos</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { title: "React + TS", students: 64, pct: 90 },
                  { title: "NestJS REST", students: 48, pct: 68 },
                  { title: "NextJS 14", students: 42, pct: 59 },
                  { title: "PostgreSQL", students: 30, pct: 42 },
                ].map((c, i) => (
                  <div key={c.title}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                      <span style={{ color: C.text }}>{i + 1}. {c.title}</span>
                      <span style={{ color: C.muted }}>{c.students} estudiantes</span>
                    </div>
                    <Progress pct={c.pct} color={[C.gold, C.teal, C.purple, C.danger][i]} />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── APP ROUTER ───────────────────────────────────────────────────
export default function KnorixPrototype() {
  const [screen, setScreen] = useState("landing");

  const screens = {
    landing:          <Landing nav={setScreen} />,
    login:            <Auth nav={setScreen} mode="login" />,
    register:         <Auth nav={setScreen} mode="register" />,
    "student-dashboard": <StudentDashboard nav={setScreen} />,
    "tutor-dashboard":   <TutorDashboard nav={setScreen} />,
    "admin-dashboard":   <AdminDashboard nav={setScreen} />,
    course:           <CoursePage nav={setScreen} />,
  };

  return (
    <div>
      {/* Quick nav bar */}
      <div style={{ position: "fixed", bottom: 16, left: "50%", transform: "translateX(-50%)",
        background: "#0e1120ee", backdropFilter: "blur(12px)", border: `1px solid #1f2438`,
        borderRadius: 40, padding: "8px 16px", display: "flex", gap: 6, zIndex: 9999 }}>
        {[
          ["🏠","landing","Landing"],
          ["🔑","login","Login"],
          ["📝","register","Registro"],
          ["📚","student-dashboard","Estudiante"],
          ["🎬","course","Curso"],
          ["🎓","tutor-dashboard","Tutor"],
          ["🛡️","admin-dashboard","Admin"],
        ].map(([icon, id, label]) => (
          <button key={id} onClick={() => setScreen(id)} style={{
            padding: "6px 12px", border: "none", borderRadius: 20, cursor: "pointer",
            fontFamily: "inherit", fontSize: 11, fontWeight: 700, transition: "all 0.2s",
            background: screen === id ? C.gold : "transparent",
            color: screen === id ? C.ink : "#6b7280",
          }}>{icon} {label}</button>
        ))}
      </div>
      {screens[screen] || screens["landing"]}
    </div>
  );
}
