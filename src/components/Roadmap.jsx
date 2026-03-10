import { useState } from "react";

const roadmap = {
  phases: [
    {
      id: 1,
      label: "Fase 1",
      duration: "Mes 1–2",
      color: "#16a34a",
      bg: "#f0fdf4",
      border: "#bbf7d0",
      tracks: [
        {
          name: "⚛️ React + TypeScript",
          priority: "CRÍTICO",
          priorityColor: "#dc2626",
          resources: [
            { name: "React Docs Oficial (react.dev)", url: "https://react.dev/learn", free: true },
            { name: "Total TypeScript – Matt Pocock", url: "https://www.totaltypescript.com/tutorials", free: true },
            { name: "Curso React + TS – Fernando Herrera (Udemy)", url: "https://www.udemy.com/course/react-de-cero-a-experto-hooks-y-mern", free: false },
          ],
          topics: ["JSX, Props, State, Hooks (useState, useEffect, useContext)", "TypeScript: tipos, interfaces, generics básicos", "React Router, fetch/axios, manejo de errores"],
          practice: "Clonar una app sencilla: lista de tareas o clima con API pública",
        },
        {
          name: "🇬🇧 Inglés A2 → B1",
          priority: "CRÍTICO",
          priorityColor: "#dc2626",
          resources: [
            { name: "Duolingo (mínimo 20 min/día)", url: "https://www.duolingo.com", free: true },
            { name: "British Council – LearnEnglish", url: "https://learnenglish.britishcouncil.org", free: true },
            { name: "Shadowing con YouTube (canales tech en inglés)", url: "https://www.youtube.com/@Fireship", free: true },
          ],
          topics: ["Vocabulario técnico: deploy, endpoint, refactor, scope, async…", "Gramática básica: presente, pasado, futuro simple", "Hablar de ti mismo: 'I am a developer, I work with React…'"],
          practice: "Practica 20 min/día. Habla en voz alta describiendo tu código en inglés",
        },
      ],
    },
    {
      id: 2,
      label: "Fase 2",
      duration: "Mes 2–3",
      color: "#0284c7",
      bg: "#f0f9ff",
      border: "#bae6fd",
      tracks: [
        {
          name: "⚡ NextJS",
          priority: "ALTO",
          priorityColor: "#ea580c",
          resources: [
            { name: "NextJS Docs Oficial (nextjs.org/docs)", url: "https://nextjs.org/docs", free: true },
            { name: "NextJS 14 – Vercel YouTube", url: "https://www.youtube.com/@VercelHQ", free: true },
            { name: "Curso NextJS – Midudev (YouTube)", url: "https://www.youtube.com/@midudev", free: true },
          ],
          topics: ["App Router vs Pages Router", "Server Components vs Client Components", "SSR, SSG, ISR — cuándo usar cada uno", "API Routes, Server Actions"],
          practice: "Portafolio personal con NextJS + desplegado en Vercel",
        },
        {
          name: "🎨 Tailwind CSS + ShadCN",
          priority: "ALTO",
          priorityColor: "#ea580c",
          resources: [
            { name: "Tailwind Docs (tailwindcss.com)", url: "https://tailwindcss.com/docs", free: true },
            { name: "ShadCN/UI Docs", url: "https://ui.shadcn.com", free: true },
            { name: "Build UI – shadcn components", url: "https://buildui.com", free: true },
          ],
          topics: ["Utility-first CSS: flex, grid, spacing, responsive", "Dark mode, temas y variables CSS", "ShadCN: instalar, customizar y extender componentes"],
          practice: "Rediseñar una UI existente con Tailwind + ShadCN",
        },
      ],
    },
    {
      id: 3,
      label: "Fase 3",
      duration: "Mes 3–5",
      color: "#7c3aed",
      bg: "#faf5ff",
      border: "#ddd6fe",
      tracks: [
        {
          name: "🟢 NodeJS + NestJS",
          priority: "ALTO",
          priorityColor: "#ea580c",
          resources: [
            { name: "NestJS Docs Oficial", url: "https://docs.nestjs.com", free: true },
            { name: "NestJS Zero to Hero – Udemy (Ariel Weinberger)", url: "https://www.udemy.com/course/nestjs-zero-to-hero", free: false },
            { name: "NodeJS con Express – FreeCodeCamp", url: "https://www.freecodecamp.org/learn", free: true },
          ],
          topics: ["Express: rutas, middlewares, REST APIs", "NestJS: módulos, controladores, servicios, DTOs", "Autenticación JWT, Guards, Pipes", "TypeORM / Prisma con PostgreSQL"],
          practice: "API REST completa: auth + CRUD + base de datos",
        },
        {
          name: "🎨 Material UI",
          priority: "MEDIO",
          priorityColor: "#ca8a04",
          resources: [
            { name: "MUI Docs Oficial (mui.com)", url: "https://mui.com/getting-started", free: true },
            { name: "MUI Tutorial – YouTube Codevolution", url: "https://www.youtube.com/@Codevolution", free: true },
          ],
          topics: ["Componentes: Button, TextField, DataGrid, Dialog", "Theming: paleta, tipografía, spacing", "sx prop vs styled components"],
          practice: "Dashboard admin con MUI + datos de una API",
        },
        {
          name: "🇬🇧 Inglés B1 conversacional",
          priority: "CRÍTICO",
          priorityColor: "#dc2626",
          resources: [
            { name: "Preply o iTalki – clases con tutor", url: "https://preply.com", free: false },
            { name: "English for Developers – Platzi", url: "https://platzi.com/cursos/ingles-desarrolladores", free: false },
            { name: "Películas/series en inglés con subtítulos EN", url: "https://www.netflix.com", free: false },
          ],
          topics: ["Presentarte profesionalmente en entrevistas", "Describir tus proyectos y decisiones técnicas", "Preguntas frecuentes: 'Tell me about yourself', 'What's your experience with…'"],
          practice: "Grábate 2 min hablando de un proyecto tuyo. Escúchate y mejora",
        },
      ],
    },
    {
      id: 4,
      label: "Fase 4",
      duration: "Mes 5–8",
      color: "#b45309",
      bg: "#fffbeb",
      border: "#fde68a",
      tracks: [
        {
          name: "☁️ AWS (Lambda, CloudFormation, CDK)",
          priority: "ALTO",
          priorityColor: "#ea580c",
          resources: [
            { name: "AWS Free Tier (cuenta gratis)", url: "https://aws.amazon.com/free", free: true },
            { name: "AWS Cloud Practitioner – FreeCodeCamp YouTube", url: "https://www.youtube.com/watch?v=SOTamWNgDKc", free: true },
            { name: "CDK Workshop Oficial", url: "https://cdkworkshop.com", free: true },
            { name: "Serverless Stack (sst.dev)", url: "https://sst.dev/guide.html", free: true },
          ],
          topics: ["Lambda: funciones serverless, triggers, capas", "API Gateway: endpoints HTTP con Lambda", "DynamoDB: NoSQL, PK/SK, queries", "CloudFormation: infraestructura como código (YAML)", "CDK: infraestructura con TypeScript"],
          practice: "Desplegar una API serverless real: Lambda + API Gateway + DynamoDB",
        },
        {
          name: "🚀 GitHub Actions + Deploy",
          priority: "MEDIO",
          priorityColor: "#ca8a04",
          resources: [
            { name: "GitHub Actions Docs", url: "https://docs.github.com/actions", free: true },
            { name: "Render / Railway (gratis para proyectos)", url: "https://render.com", free: true },
          ],
          topics: ["Workflows: on push, on PR", "Build → test → deploy automático", "Secrets y variables de entorno en CI/CD", "Deploy a Render/Railway/Vercel desde GitHub"],
          practice: "Pipeline completo: push → tests → deploy automático a Render",
        },
      ],
    },
    {
      id: 5,
      label: "Fase 5",
      duration: "Mes 8–12",
      color: "#0f766e",
      bg: "#f0fdfa",
      border: "#99f6e4",
      tracks: [
        {
          name: "🏗️ Proyecto FullStack Real",
          priority: "CRÍTICO",
          priorityColor: "#dc2626",
          resources: [
            { name: "GitHub (sube TODO con README en inglés)", url: "https://github.com", free: true },
            { name: "Dev.to – escribe sobre lo que aprendes", url: "https://dev.to", free: true },
          ],
          topics: ["1 proyecto grande: NextJS + NestJS + PostgreSQL + AWS", "Tests básicos: Jest, Supertest", "README profesional en inglés", "Desplegado y funcionando (no solo en localhost)"],
          practice: "Puede ser: app de gestión, clon de Trello/Notion, SaaS simple",
        },
        {
          name: "🇬🇧 Inglés para entrevistas",
          priority: "CRÍTICO",
          priorityColor: "#dc2626",
          resources: [
            { name: "Glassdoor – preguntas de entrevistas reales", url: "https://www.glassdoor.com", free: true },
            { name: "LeetCode (fáciles en inglés)", url: "https://leetcode.com", free: true },
            { name: "Mock interviews con ChatGPT en inglés", url: "https://chat.openai.com", free: true },
          ],
          topics: ["Behavioral questions: STAR method", "Technical questions: explica tu código en inglés", "Negociación de salario básica en inglés"],
          practice: "Haz una mock interview con ChatGPT: 'Interview me for a React developer position'",
        },
      ],
    },
  ],
};

const priorityOrder = { "CRÍTICO": 0, "ALTO": 1, "MEDIO": 2 };

export default function Roadmap() {
  const [activePhase, setActivePhase] = useState(1);
  const [openTrack, setOpenTrack] = useState(null);

  const phase = roadmap.phases.find(p => p.id === activePhase);

  return (
    <div style={{
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      background: "#0f172a",
      minHeight: "100vh",
      padding: "0",
      color: "#e2e8f0",
    }}>
      {/* Hero Header */}
      <div style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
        borderBottom: "1px solid #1e293b",
        padding: "32px 24px 0",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, right: 0, width: "300px", height: "300px",
          background: "radial-gradient(circle, #16a34a22 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
            <span style={{ fontSize: "28px" }}>🗺️</span>
            <span style={{ fontSize: "11px", letterSpacing: "3px", color: "#16a34a", fontWeight: 700, textTransform: "uppercase" }}>Plan de Aprendizaje</span>
          </div>
          <h1 style={{ fontSize: "clamp(22px, 4vw, 34px)", fontWeight: 800, margin: "0 0 8px", lineHeight: 1.2, color: "#f8fafc" }}>
            De Junior a FullStack Developer
          </h1>
          <p style={{ fontSize: "14px", color: "#94a3b8", margin: "0 0 24px", maxWidth: "560px", lineHeight: 1.6 }}>
            12 meses. Stack moderno completo + inglés B1. Recursos gratuitos priorizados. Sin excusas. 💪
          </p>

          {/* Phase tabs */}
          <div style={{ display: "flex", gap: "4px", overflowX: "auto", paddingBottom: "0" }}>
            {roadmap.phases.map(p => (
              <button
                key={p.id}
                onClick={() => { setActivePhase(p.id); setOpenTrack(null); }}
                style={{
                  padding: "10px 18px",
                  border: "none",
                  borderRadius: "8px 8px 0 0",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: "12px",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                  background: activePhase === p.id ? p.bg : "transparent",
                  color: activePhase === p.id ? p.color : "#64748b",
                  borderBottom: activePhase === p.id ? `3px solid ${p.color}` : "3px solid transparent",
                }}
              >
                {p.label} · {p.duration}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Phase Content */}
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "24px 24px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {phase.tracks
            .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
            .map((track, i) => {
              const key = `${phase.id}-${i}`;
              const isOpen = openTrack === key;
              return (
                <div
                  key={key}
                  style={{
                    background: "#1e293b",
                    border: `1px solid ${isOpen ? phase.color : "#334155"}`,
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "border-color 0.2s",
                  }}
                >
                  {/* Track Header */}
                  <button
                    onClick={() => setOpenTrack(isOpen ? null : key)}
                    style={{
                      width: "100%",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: "16px 20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      textAlign: "left",
                      gap: "12px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
                      <span style={{ fontSize: "18px" }}>{track.name.split(" ")[0]}</span>
                      <div>
                        <div style={{ fontSize: "15px", fontWeight: 700, color: "#f1f5f9" }}>
                          {track.name.slice(track.name.indexOf(" ") + 1)}
                        </div>
                        <span style={{
                          fontSize: "10px", fontWeight: 700, letterSpacing: "1px",
                          color: track.priorityColor,
                          background: track.priorityColor + "15",
                          padding: "2px 8px", borderRadius: "4px",
                        }}>
                          {track.priority}
                        </span>
                      </div>
                    </div>
                    <span style={{ color: "#64748b", fontSize: "18px", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▾</span>
                  </button>

                  {/* Track Body */}
                  {isOpen && (
                    <div style={{ padding: "0 20px 20px", borderTop: `1px solid #334155` }}>
                      {/* Topics */}
                      <div style={{ marginTop: "16px", marginBottom: "16px" }}>
                        <div style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", letterSpacing: "1px", marginBottom: "8px" }}>QUÉ APRENDER</div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                          {track.topics.map((t, ti) => (
                            <div key={ti} style={{ display: "flex", gap: "8px", fontSize: "13px", color: "#cbd5e1", lineHeight: 1.5 }}>
                              <span style={{ color: phase.color, marginTop: "1px", flexShrink: 0 }}>▸</span>
                              <span>{t}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Practice */}
                      <div style={{
                        background: phase.color + "12",
                        border: `1px solid ${phase.color}30`,
                        borderRadius: "8px",
                        padding: "12px 14px",
                        marginBottom: "16px",
                      }}>
                        <div style={{ fontSize: "11px", fontWeight: 700, color: phase.color, letterSpacing: "1px", marginBottom: "4px" }}>🎯 PRÁCTICA</div>
                        <div style={{ fontSize: "13px", color: "#e2e8f0", lineHeight: 1.5 }}>{track.practice}</div>
                      </div>

                      {/* Resources */}
                      <div>
                        <div style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", letterSpacing: "1px", marginBottom: "8px" }}>RECURSOS</div>
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                          {track.resources.map((r, ri) => (
                            <a
                              key={ri}
                              href={r.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "8px 12px",
                                background: "#0f172a",
                                borderRadius: "6px",
                                textDecoration: "none",
                                border: "1px solid #334155",
                                transition: "border-color 0.15s",
                                gap: "8px",
                              }}
                              onMouseEnter={e => e.currentTarget.style.borderColor = phase.color}
                              onMouseLeave={e => e.currentTarget.style.borderColor = "#334155"}
                            >
                              <span style={{ fontSize: "13px", color: "#94a3b8" }}>{r.name}</span>
                              <span style={{
                                fontSize: "10px", fontWeight: 700, padding: "2px 7px", borderRadius: "4px",
                                background: r.free ? "#16a34a20" : "#f59e0b20",
                                color: r.free ? "#4ade80" : "#fbbf24",
                                flexShrink: 0,
                              }}>
                                {r.free ? "GRATIS" : "PAGO"}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
        </div>

        {/* Tips footer */}
        <div style={{
          marginTop: "28px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "12px",
        }}>
          {[
            { icon: "⏰", title: "Tiempo diario mínimo", text: "2h de código + 20 min inglés. Constancia > intensidad." },
            { icon: "🏗️", title: "Aprende construyendo", text: "Cada tema → un proyecto pequeño real. No solo tutoriales." },
            { icon: "📢", title: "Muestra tu progreso", text: "Sube todo a GitHub. Publica en LinkedIn. El mundo te debe ver." },
            { icon: "🤝", title: "Comunidad", text: "Discord de Midudev, FreeCodeCamp, y r/learnprogramming en inglés." },
          ].map((tip, i) => (
            <div key={i} style={{
              background: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "10px",
              padding: "14px",
            }}>
              <div style={{ fontSize: "20px", marginBottom: "6px" }}>{tip.icon}</div>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#f1f5f9", marginBottom: "4px" }}>{tip.title}</div>
              <div style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.5 }}>{tip.text}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
