import { useState, useEffect } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --ink: #0a0a0f;
    --paper: #f5f2eb;
    --gold: #e8c547;
    --gold-dim: #e8c54722;
    --teal: #0fccb0;
    --teal-dim: #0fccb015;
    --muted: #6b6b7a;
    --border: #e8e4d9;
    --border-dark: #1e1e2a;
  }

  body { font-family: 'DM Sans', sans-serif; }

  .lx-page {
    min-height: 100vh;
    transition: background 0.4s, color 0.4s;
  }

  .lx-page.dark {
    background: var(--ink);
    color: #f0ede6;
    --border: var(--border-dark);
    --muted: #888899;
    --paper: #0a0a0f;
  }

  .lx-page.light {
    background: var(--paper);
    color: var(--ink);
  }

  /* NAV */
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 22px 48px;
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    z-index: 100;
    backdrop-filter: blur(12px);
    background: inherit;
  }

  .logo {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 22px;
    letter-spacing: -0.5px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .logo-dot {
    width: 8px; height: 8px;
    background: var(--gold);
    border-radius: 50%;
    display: inline-block;
  }

  .nav-links {
    display: flex;
    gap: 32px;
    list-style: none;
    font-size: 13px;
    font-weight: 500;
  }

  .nav-links li { cursor: pointer; opacity: 0.6; transition: opacity 0.2s; }
  .nav-links li:hover { opacity: 1; }

  .nav-right { display: flex; align-items: center; gap: 12px; }

  .btn-ghost {
    padding: 8px 18px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    border: 1px solid var(--border);
    background: transparent;
    color: inherit;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .btn-ghost:hover { border-color: var(--gold); color: var(--gold); }

  .btn-primary {
    padding: 8px 20px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    background: var(--gold);
    color: var(--ink);
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px #e8c54740; }

  .toggle-btn {
    width: 36px; height: 36px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: transparent;
    cursor: pointer;
    font-size: 16px;
    display: flex; align-items: center; justify-content: center;
    transition: border-color 0.2s;
  }
  .toggle-btn:hover { border-color: var(--gold); }

  /* HERO */
  .hero {
    padding: 80px 48px 60px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
  }

  .hero-tag {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--teal);
    margin-bottom: 20px;
    padding: 6px 12px;
    border: 1px solid var(--teal);
    border-radius: 20px;
  }

  .hero-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(40px, 5vw, 64px);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -2px;
    margin-bottom: 20px;
  }

  .hero-title .accent { color: var(--gold); }

  .hero-sub {
    font-size: 16px;
    line-height: 1.7;
    color: var(--muted);
    margin-bottom: 36px;
    max-width: 440px;
  }

  .hero-actions { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }

  .btn-large {
    padding: 14px 32px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    background: var(--gold);
    color: var(--ink);
    font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
  }
  .btn-large:hover { transform: translateY(-2px); box-shadow: 0 10px 30px #e8c54750; }

  .btn-large-ghost {
    padding: 14px 32px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    background: transparent;
    border: 1px solid var(--border);
    color: inherit;
    font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
  }
  .btn-large-ghost:hover { border-color: var(--muted); }

  .hero-stat {
    display: flex; gap: 6px; align-items: baseline; margin-top: 32px;
  }
  .hero-stat-num {
    font-family: 'Syne', sans-serif;
    font-size: 28px; font-weight: 800;
    color: var(--teal);
  }
  .hero-stat-label { font-size: 12px; color: var(--muted); }
  .hero-stats { display: flex; gap: 32px; margin-top: 32px; padding-top: 24px; border-top: 1px solid var(--border); }

  /* Hero visual */
  .hero-visual {
    position: relative;
    height: 420px;
  }

  .course-card {
    position: absolute;
    border-radius: 16px;
    padding: 20px;
    font-size: 13px;
    transition: transform 0.3s;
  }

  .course-card:hover { transform: translateY(-4px) !important; }

  .card-dark {
    background: #13131f;
    border: 1px solid #2a2a3a;
    color: #f0ede6;
    top: 0; left: 0;
    width: 260px;
  }

  .card-light-style {
    background: #ffffff;
    border: 1px solid #e8e4d9;
    color: #0a0a0f;
    bottom: 20px; right: 0;
    width: 240px;
  }

  .card-gold {
    background: var(--gold);
    color: var(--ink);
    top: 160px; right: 30px;
    width: 200px;
    border: none;
  }

  .card-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    opacity: 0.5;
    margin-bottom: 8px;
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 10px;
    line-height: 1.3;
  }

  .card-meta { font-size: 11px; opacity: 0.6; }

  .card-stars { color: var(--gold); font-size: 11px; margin-bottom: 4px; }
  .card-stars.dark-card { color: var(--gold); }

  .progress-bar {
    height: 4px;
    background: #e8e4d9;
    border-radius: 2px;
    margin-top: 10px;
    overflow: hidden;
  }
  .progress-fill { height: 100%; background: var(--teal); border-radius: 2px; }

  .avatar-row { display: flex; gap: -4px; margin-top: 10px; }
  .avatar {
    width: 24px; height: 24px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; font-weight: 700;
    border: 2px solid #13131f;
    margin-left: -4px;
  }
  .avatar:first-child { margin-left: 0; }

  /* HOW IT WORKS */
  .section {
    padding: 80px 48px;
    max-width: 1200px;
    margin: 0 auto;
  }

  .section-tag {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 12px;
  }

  .section-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(28px, 3vw, 42px);
    font-weight: 800;
    letter-spacing: -1px;
    margin-bottom: 12px;
    line-height: 1.1;
  }

  .section-sub { font-size: 15px; color: var(--muted); max-width: 500px; line-height: 1.7; margin-bottom: 48px; }

  .how-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    border: 1px solid var(--border);
    border-radius: 16px;
    overflow: hidden;
  }

  .how-item {
    padding: 36px 32px;
    border-right: 1px solid var(--border);
    transition: background 0.2s;
  }
  .how-item:last-child { border-right: none; }
  .how-item:hover { background: var(--gold-dim); }

  .how-number {
    font-family: 'Syne', sans-serif;
    font-size: 48px;
    font-weight: 800;
    color: var(--gold);
    opacity: 0.3;
    line-height: 1;
    margin-bottom: 16px;
  }

  .how-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 17px; margin-bottom: 8px; }
  .how-desc { font-size: 13px; color: var(--muted); line-height: 1.7; }

  /* ROLES */
  .roles-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .role-card {
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 32px;
    transition: all 0.2s;
    cursor: default;
  }

  .role-card:hover { border-color: var(--gold); transform: translateY(-3px); }

  .role-icon { font-size: 32px; margin-bottom: 16px; }
  .role-name { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; margin-bottom: 6px; }
  .role-desc { font-size: 13px; color: var(--muted); line-height: 1.7; margin-bottom: 16px; }
  .role-perks { display: flex; flex-direction: column; gap: 6px; }
  .role-perk { font-size: 12px; display: flex; gap: 8px; color: var(--muted); }
  .role-perk span:first-child { color: var(--teal); flex-shrink: 0; }

  /* PLANS */
  .plans-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }

  .plan-card {
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 32px;
    transition: all 0.25s;
    position: relative;
    overflow: hidden;
  }

  .plan-card.featured {
    background: var(--ink);
    color: #f0ede6;
    border-color: var(--gold);
  }

  .lx-page.light .plan-card.featured {
    background: var(--ink);
  }

  .plan-badge {
    position: absolute; top: 16px; right: 16px;
    background: var(--gold); color: var(--ink);
    font-size: 9px; font-weight: 800; letter-spacing: 1px;
    padding: 3px 10px; border-radius: 20px;
  }

  .plan-name { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 16px; margin-bottom: 6px; }
  .plan-price { font-family: 'Syne', sans-serif; font-size: 36px; font-weight: 800; color: var(--gold); margin-bottom: 4px; }
  .plan-period { font-size: 12px; color: var(--muted); margin-bottom: 20px; }
  .plan-divider { height: 1px; background: var(--border); margin-bottom: 20px; }
  .plan-features { display: flex; flex-direction: column; gap: 8px; margin-bottom: 24px; }
  .plan-feature { font-size: 12px; display: flex; gap: 8px; }
  .plan-feature span:first-child { color: var(--teal); }

  /* TRUST */
  .trust-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }

  .trust-item {
    padding: 28px 32px;
    border: 1px solid var(--border);
    border-radius: 16px;
    display: flex;
    gap: 20px;
    align-items: flex-start;
    transition: border-color 0.2s;
  }
  .trust-item:hover { border-color: var(--teal); }

  .trust-icon { font-size: 28px; flex-shrink: 0; }
  .trust-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; margin-bottom: 6px; }
  .trust-desc { font-size: 12px; color: var(--muted); line-height: 1.7; }

  /* CTA */
  .cta-section {
    margin: 0 48px 80px;
    border-radius: 20px;
    padding: 72px 60px;
    background: var(--ink);
    color: #f0ede6;
    position: relative;
    overflow: hidden;
    text-align: center;
  }

  .lx-page.light .cta-section { background: var(--ink); }

  .cta-bg {
    position: absolute; top: -80px; left: 50%; transform: translateX(-50%);
    width: 500px; height: 300px;
    background: radial-gradient(ellipse, #e8c54720 0%, transparent 70%);
    pointer-events: none;
  }

  .cta-title {
    font-family: 'Syne', sans-serif;
    font-size: clamp(28px, 4vw, 48px);
    font-weight: 800;
    letter-spacing: -1.5px;
    margin-bottom: 16px;
    line-height: 1.1;
  }

  .cta-sub { font-size: 15px; color: #888; margin-bottom: 36px; line-height: 1.7; }
  .cta-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }

  /* FOOTER */
  .footer {
    padding: 32px 48px;
    border-top: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: var(--muted);
  }

  /* SEPARATOR */
  .sep { height: 1px; background: var(--border); margin: 0 48px; }

  @media (max-width: 768px) {
    .nav { padding: 16px 20px; }
    .nav-links { display: none; }
    .hero { grid-template-columns: 1fr; padding: 40px 20px; }
    .hero-visual { display: none; }
    .section { padding: 48px 20px; }
    .how-grid { grid-template-columns: 1fr; }
    .roles-grid { grid-template-columns: 1fr; }
    .plans-grid { grid-template-columns: 1fr; }
    .trust-grid { grid-template-columns: 1fr; }
    .cta-section { margin: 0 20px 40px; padding: 48px 24px; }
    .footer { padding: 24px 20px; flex-direction: column; gap: 8px; text-align: center; }
  }
`;

export default function LearnexLanding() {
  const [dark, setDark] = useState(true);
  const [activeRole, setActiveRole] = useState("tutor");

  return (
    <>
      <style>{style}</style>
      <div className={`lx-page ${dark ? "dark" : "light"}`}>

        {/* NAV */}
        <nav className="nav">
          <div className="logo">
            LEARNEX<span className="logo-dot" />
          </div>
          <ul className="nav-links">
            <li>Explorar</li>
            <li>Para Tutores</li>
            <li>Planes</li>
            <li>Nosotros</li>
          </ul>
          <div className="nav-right">
            <button className="toggle-btn" onClick={() => setDark(!dark)}>
              {dark ? "☀️" : "🌙"}
            </button>
            <button className="btn-ghost">Ingresar</button>
            <button className="btn-primary">Comenzar gratis</button>
          </div>
        </nav>

        {/* HERO */}
        <div className="hero">
          <div>
            <div className="hero-tag">
              <span style={{ width: 6, height: 6, background: "var(--teal)", borderRadius: "50%", display: "inline-block" }} />
              Plataforma de aprendizaje
            </div>
            <h1 className="hero-title">
              Aprende.<br />
              Enseña.<br />
              <span className="accent">Crece.</span>
            </h1>
            <p className="hero-sub">
              LEARNEX conecta tutores verificados con estudiantes que quieren aprender de verdad. Sin barreras, sin estafas, con resultados reales.
            </p>
            <div className="hero-actions">
              <button className="btn-large">Explorar cursos</button>
              <button className="btn-large-ghost">Quiero enseñar →</button>
            </div>
            <div className="hero-stats">
              {[["2.4K+", "Estudiantes activos"], ["180+", "Tutores verificados"], ["4.9★", "Calificación media"]].map(([n, l]) => (
                <div className="hero-stat" key={l} style={{ flexDirection: "column", gap: 2 }}>
                  <span className="hero-stat-num">{n}</span>
                  <span className="hero-stat-label">{l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Floating cards */}
          <div className="hero-visual">
            <div className="course-card card-dark">
              <div className="card-label">Curso destacado</div>
              <div className="card-title">React + TypeScript desde cero</div>
              <div className="card-stars dark-card">★★★★★</div>
              <div className="card-meta">Por Carlos M. · 42 lecciones · 8h</div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: "65%" }} /></div>
              <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 4 }}>65% completado</div>
              <div className="avatar-row" style={{ marginTop: 10 }}>
                {[["A","#e8c547"],["B","#0fccb0"],["C","#f87171"],["D","#a78bfa"]].map(([l,c]) => (
                  <div className="avatar" key={l} style={{ background: c, color: "#0a0a0f" }}>{l}</div>
                ))}
                <div className="avatar" style={{ background: "#2a2a3a", color: "#888", fontSize: 9 }}>+12</div>
              </div>
            </div>

            <div className="course-card card-gold" style={{ transform: "rotate(2deg)" }}>
              <div className="card-label" style={{ opacity: 0.5 }}>Tutor verificado</div>
              <div className="card-title">Ana Pérez</div>
              <div style={{ fontSize: 11 }}>⭐ 4.97 · 320 estudiantes</div>
              <div style={{ marginTop: 10, fontSize: 11, fontWeight: 600 }}>8 cursos publicados</div>
            </div>

            <div className="course-card card-light-style">
              <div className="card-label">Nuevo curso</div>
              <div className="card-title">NestJS API REST profesional</div>
              <div className="card-stars">★★★★☆</div>
              <div className="card-meta">$49.000 COP · 28 lecciones</div>
              <button style={{ marginTop: 12, width: "100%", padding: "8px", background: "var(--ink)", color: "#f0ede6", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "DM Sans, sans-serif" }}>
                Inscribirme
              </button>
            </div>
          </div>
        </div>

        <div className="sep" />

        {/* HOW IT WORKS */}
        <div className="section">
          <div className="section-tag">¿Cómo funciona?</div>
          <h2 className="section-title">Simple para todos</h2>
          <p className="section-sub">Tres pasos para empezar, ya seas tutor o estudiante.</p>

          {/* Role toggle */}
          <div style={{ display: "flex", gap: 4, marginBottom: 32, background: dark ? "#13131f" : "#ede9e0", padding: 4, borderRadius: 10, width: "fit-content" }}>
            {["tutor", "estudiante"].map(r => (
              <button key={r} onClick={() => setActiveRole(r)} style={{
                padding: "8px 24px", border: "none", borderRadius: 8, cursor: "pointer",
                fontWeight: 600, fontSize: 13, fontFamily: "DM Sans, sans-serif",
                background: activeRole === r ? "var(--gold)" : "transparent",
                color: activeRole === r ? "var(--ink)" : "var(--muted)",
                transition: "all 0.2s",
              }}>
                {r === "tutor" ? "Soy Tutor" : "Soy Estudiante"}
              </button>
            ))}
          </div>

          <div className="how-grid">
            {(activeRole === "tutor" ? [
              ["01", "Aplica como tutor", "Completa tu perfil con tu experiencia, carta de presentación y video. El equipo LEARNEX lo revisa en 48h."],
              ["02", "Elige tu plan", "Selecciona el plan que se adapta a cuántos cursos quieres publicar y cuántos estudiantes esperas."],
              ["03", "Publica y monetiza", "Sube tus cursos, fija el precio (o hazlos gratis) y empieza a ganar. Tú controlas tu contenido."],
            ] : [
              ["01", "Explora cursos", "Busca por categoría, nivel o tutor. Filtra por precio, duración o calificación. Preview gratis antes de comprar."],
              ["02", "Aprende a tu ritmo", "Accede desde cualquier dispositivo. Guarda tu progreso, toma notas y descarga recursos por lección."],
              ["03", "Certifícate", "Al completar el 100% del curso, obtén tu certificado verificable con código único. Compártelo en LinkedIn."],
            ]).map(([n, t, d]) => (
              <div className="how-item" key={n}>
                <div className="how-number">{n}</div>
                <div className="how-title">{t}</div>
                <div className="how-desc">{d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="sep" />

        {/* TRUST */}
        <div className="section">
          <div className="section-tag">Confianza</div>
          <h2 className="section-title">Diseñado para que confíes</h2>
          <p className="section-sub">Cada decisión de diseño existe para proteger tanto a tutores como a estudiantes.</p>
          <div className="trust-grid">
            {[
              ["🛡️", "Tutores 100% verificados", "Ningún tutor publica sin pasar por revisión manual. Badge visible en cada perfil y curso."],
              ["👁️", "Preview gratuito", "Las primeras lecciones de cada curso son accesibles sin pagar. Prueba antes de comprometerte."],
              ["↩️", "Garantía de 7 días", "Si no estás satisfecho en los primeros 7 días, te devolvemos el dinero. Sin preguntas."],
              ["⭐", "Reseñas verificadas", "Solo estudiantes que compraron el curso pueden dejar reseña. Cero reseñas falsas."],
              ["📜", "Certificados verificables", "Cada certificado tiene un código único que cualquier empleador puede verificar en línea."],
              ["💬", "Soporte real", "Foro activo por curso, respuestas del tutor y soporte de la plataforma cuando lo necesitas."],
            ].map(([icon, title, desc]) => (
              <div className="trust-item" key={title}>
                <div className="trust-icon">{icon}</div>
                <div>
                  <div className="trust-title">{title}</div>
                  <div className="trust-desc">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sep" />

        {/* PLANS */}
        <div className="section">
          <div className="section-tag">Planes para tutores</div>
          <h2 className="section-title">Invierte en tu audiencia</h2>
          <p className="section-sub">Paga por el plan, quédate con tus ganancias. Sin comisiones sorpresa.</p>
          <div className="plans-grid">
            {[
              { name: "Básico", price: "$15K", period: "COP / mes", featured: false, courses: "Hasta 3 cursos", students: "100 estudiantes", features: ["Badge de verificado", "Estadísticas básicas", "Soporte por email", "Foro por curso"] },
              { name: "Pro", price: "$35K", period: "COP / mes", featured: true, courses: "Hasta 10 cursos", students: "500 estudiantes", features: ["Todo lo del Básico", "Cupones de descuento", "Estadísticas avanzadas", "Certificados personalizados", "Soporte prioritario"] },
              { name: "Ilimitado", price: "$70K", period: "COP / mes", featured: false, courses: "Cursos ilimitados", students: "Sin límite", features: ["Todo lo del Pro", "Branding personalizado", "API access", "Gestor dedicado", "Plan anual con 20% off"] },
            ].map(plan => (
              <div className={`plan-card ${plan.featured ? "featured" : ""}`} key={plan.name}>
                {plan.featured && <div className="plan-badge">POPULAR</div>}
                <div className="plan-name">{plan.name}</div>
                <div className="plan-price">{plan.price}</div>
                <div className="plan-period">{plan.period} · {plan.courses}</div>
                <div className="plan-divider" />
                <div className="plan-features">
                  {plan.features.map(f => (
                    <div className="plan-feature" key={f}>
                      <span>✓</span><span style={{ color: plan.featured ? "#ccc" : "var(--muted)" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button className={plan.featured ? "btn-primary" : "btn-ghost"} style={{ width: "100%", padding: "12px" }}>
                  Empezar con {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="cta-section">
          <div className="cta-bg" />
          <div className="section-tag" style={{ color: "var(--gold)", marginBottom: 16 }}>Únete hoy</div>
          <h2 className="cta-title">
            Tu conocimiento<br />
            <span style={{ color: "var(--gold)" }}>vale dinero.</span>
          </h2>
          <p className="cta-sub">
            Miles de personas quieren aprender lo que tú sabes.<br />
            LEARNEX te da las herramientas para enseñarles.
          </p>
          <div className="cta-actions">
            <button className="btn-large">Crear mi cuenta gratis</button>
            <button className="btn-large-ghost" style={{ color: "#888", borderColor: "#333" }}>Ver cursos disponibles</button>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="footer">
          <div className="logo" style={{ fontSize: 16 }}>LEARNEX<span className="logo-dot" /></div>
          <div style={{ display: "flex", gap: 24 }}>
            {["Términos", "Privacidad", "Soporte", "Blog"].map(l => (
              <span key={l} style={{ cursor: "pointer" }}>{l}</span>
            ))}
          </div>
          <div>© 2025 LEARNEX. Hecho con 💛</div>
        </footer>

      </div>
    </>
  );
}
