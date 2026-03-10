import { useState } from "react";

const sections = [
  {
    id: "foto",
    icon: "📸",
    title: "Foto de Perfil",
    urgency: "PRIMERO",
    urgencyColor: "#dc2626",
    time: "30 min",
    why: "Perfiles con foto reciben 21x más visitas. Sin foto pareces un bot o una cuenta abandonada.",
    steps: [
      "Fondo liso: pared blanca, gris o verde (como en las fotos de carnet)",
      "Ropa: camisa o camiseta limpia, sin logos llamativos — no tienes que ir de corbata",
      "Cara centrada, bien iluminada — luz natural de frente funciona perfectamente",
      "Sonrisa natural, no forzada",
      "Resolución mínima: 400x400px — puedes tomarte la foto con tu celular",
      "NO usar: fotos de fiesta, filtros de Snapchat, fotos de cuerpo entero o lentes de sol",
    ],
    tip: "Si no tienes cómo tomar una buena foto hoy, usa el modo retrato del celular con buena luz y fondo limpio. Es suficiente.",
    example: null,
  },
  {
    id: "banner",
    icon: "🖼️",
    title: "Banner (Imagen de Fondo)",
    urgency: "FÁCIL",
    urgencyColor: "#16a34a",
    time: "20 min",
    why: "El banner vacío azul por defecto grita 'esta cuenta está abandonada'. Es lo primero que se ve al entrar.",
    steps: [
      "Ve a canva.com → busca 'LinkedIn Banner' → hay plantillas gratis",
      "Pon algo simple: tu nombre, tu stack (React • NodeJS • NextJS) y un fondo oscuro o verde",
      "Tamaño correcto: 1584 x 396 px (Canva lo ajusta automático)",
      "No tiene que ser perfecto — mejor uno simple que ninguno",
    ],
    tip: "En Canva busca 'LinkedIn Banner Developer' — hay decenas de plantillas gratis listas para editar en 10 minutos.",
    example: "Ejemplo de texto para el banner: Carlos Rojas · FullStack Developer · React • NodeJS • NextJS • AWS",
  },
  {
    id: "titular",
    icon: "✍️",
    title: "Titular (Headline)",
    urgency: "CRÍTICO",
    urgencyColor: "#dc2626",
    time: "10 min",
    why: "Es lo que aparece bajo tu nombre en TODAS partes: búsquedas, comentarios, mensajes. Los reclutadores lo leen en 2 segundos.",
    steps: [
      "NO pongas solo 'Estudiante' o 'Buscando empleo' — eso no te vende",
      "Fórmula: [Rol] | [Stack principal] | [Valor que aportas]",
      "Máximo 220 caracteres",
      "Incluye palabras clave que los reclutadores buscan: React, NodeJS, FullStack, TypeScript",
    ],
    tip: null,
    example: "FullStack Developer | React · NextJS · NodeJS · NestJS | Apasionado por construir productos web escalables 🚀",
  },
  {
    id: "about",
    icon: "📝",
    title: "Sección 'Acerca de'",
    urgency: "CRÍTICO",
    urgencyColor: "#dc2626",
    time: "45 min",
    why: "Es tu carta de presentación. Muchos reclutadores la leen antes de ver la experiencia. Vacía = descartado al instante.",
    steps: [
      "Párrafo 1 (2-3 líneas): quién eres y qué haces — directo al grano",
      "Párrafo 2 (3-4 líneas): tu stack técnico y qué tipo de proyectos has hecho",
      "Párrafo 3 (2 líneas): qué buscas / hacia dónde vas profesionalmente",
      "Lista de tecnologías al final: hace más fácil el escaneo visual",
      "Escríbelo en primera persona: 'Soy desarrollador...', no 'Carlos es un desarrollador...'",
      "Máximo 2000 caracteres — conciso y claro",
    ],
    tip: "Escríbelo primero en español, luego tradúcelo al inglés con DeepL (deepl.com) y lo revisas. Tener el About en inglés abre puertas internacionales.",
    example: `Soy Tecnólogo en Análisis y Desarrollo de Sistemas con experiencia construyendo aplicaciones web FullStack.

Trabajo con tecnologías modernas como React, NextJS, NodeJS, NestJS y TypeScript en el frontend y backend. He desplegado proyectos usando AWS (Lambda, DynamoDB), GitHub Actions y plataformas como Render y Railway.

Actualmente estoy ampliando mi stack hacia arquitecturas serverless con AWS CDK y CloudFormation, y mejorando mi inglés técnico para trabajar en equipos internacionales.

🛠 Stack: React · NextJS · NodeJS · NestJS · TypeScript · PostgreSQL · MySQL · AWS · Tailwind CSS · Git`,
  },
  {
    id: "experiencia",
    icon: "💼",
    title: "Experiencia",
    urgency: "CRÍTICO",
    urgencyColor: "#dc2626",
    time: "1 hora",
    why: "Si no tienes experiencia formal, los proyectos propios cuentan. Un LinkedIn sin experiencia no genera confianza.",
    steps: [
      "Agrega tus proyectos como experiencia: empresa = 'Proyecto Propio' o 'Freelance'",
      "Cada entrada: título del rol, fechas, 3-5 bullets de lo que hiciste y con qué tecnologías",
      "Usa verbos de acción: Desarrollé, Implementé, Desplegué, Integré, Optimicé",
      "Menciona el stack en cada entrada — los reclutadores buscan por tecnologías",
      "Si puedes, agrega el link del proyecto o del repo de GitHub",
      "No inventes fechas ni empresas — sé honesto, los proyectos propios son válidos",
    ],
    tip: "Un proyecto bien descrito en LinkedIn vale más que 3 proyectos sin descripción. Calidad > cantidad.",
    example: `Desarrollador FullStack — Proyecto Propio
Junio 2023 – Presente

• Desarrollé una aplicación web FullStack con React + NodeJS (Express) y TypeScript
• Implementé base de datos PostgreSQL con autenticación JWT
• Desplegué la aplicación con GitHub Actions hacia Railway
• Stack: React, NodeJS, TypeScript, PostgreSQL, GitHub Actions`,
  },
  {
    id: "educacion",
    icon: "🎓",
    title: "Educación",
    urgency: "NORMAL",
    urgencyColor: "#0284c7",
    time: "15 min",
    why: "Sencillo pero no lo dejes vacío. Agrega tu formación del SENA con descripción de lo que aprendiste.",
    steps: [
      "Tecnólogo en Análisis y Desarrollo de Sistemas de Información — SENA",
      "Técnico en Programación de Software — SENA",
      "En la descripción: menciona las tecnologías y skills clave que aprendiste",
      "No agregues el bachiller — no es relevante para un cargo tech",
    ],
    tip: null,
    example: null,
  },
  {
    id: "skills",
    icon: "🛠️",
    title: "Habilidades (Skills)",
    urgency: "ALTO",
    urgencyColor: "#ea580c",
    time: "15 min",
    why: "LinkedIn usa estas palabras clave para mostrarte en búsquedas de reclutadores. Sin skills = invisible.",
    steps: [
      "Agrega mínimo 10–15 skills técnicas: React, NodeJS, TypeScript, NextJS, NestJS, PostgreSQL, MySQL, AWS, Git, GitHub, Tailwind CSS, REST API, Docker (si lo conoces)",
      "Agrega skills blandas: Teamwork, Problem Solving, Communication",
      "Pide a amigos o conocidos que te los validen (endorsements) — aumenta credibilidad",
      "LinkedIn te permite tener hasta 50 skills — llena lo que realmente manejas",
    ],
    tip: "Pídele a Juan (tu amigo) que te valide las skills. Un aval de alguien con experiencia pesa mucho.",
    example: null,
  },
  {
    id: "proyectos",
    icon: "🚀",
    title: "Proyectos (Sección Featured)",
    urgency: "ALTO",
    urgencyColor: "#ea580c",
    time: "30 min",
    why: "La sección 'Destacado' (Featured) aparece justo después del About. Es lo más visible de tu perfil.",
    steps: [
      "Agrega 2-3 proyectos con screenshot o link al repositorio de GitHub",
      "Cada proyecto: nombre, descripción breve (2-3 líneas), stack usado y link",
      "Si no tienes proyectos desplegados, sube el repo a GitHub con un README bien escrito",
      "Un README con capturas de pantalla y descripción clara hace que tu GitHub brille",
    ],
    tip: "No necesitas 10 proyectos. Con 2-3 proyectos bien presentados y funcionando en producción es suficiente para entrar al mercado.",
    example: null,
  },
  {
    id: "actividad",
    icon: "📣",
    title: "Actividad y Visibilidad",
    urgency: "MEDIO",
    urgencyColor: "#ca8a04",
    time: "10 min/día",
    why: "LinkedIn premia la actividad. Perfiles activos aparecen más en búsquedas. No tienes que publicar todos los días.",
    steps: [
      "Dale like y comenta en posts de tecnología — eso muestra que estás activo",
      "Comparte lo que aprendes: '¡Hoy aprendí a hacer X con React!' — los reclutadores aman eso",
      "Sigue a: @midudev, @Fernando Herrera, @Fireship, páginas de empresas tech que te interesan",
      "Conecta con otros developers — cuantas más conexiones, más visible eres",
      "1 post por semana es más que suficiente para empezar",
    ],
    tip: "No necesitas ser influencer. Solo estar presente. Un post al mes es mejor que cero posts.",
    example: `Ejemplo de post simple:
"Hoy terminé mi primer proyecto con React + NodeJS + PostgreSQL. 
Aprendí a manejar autenticación JWT y a desplegar en Railway.
Aquí el repo: [link]
#React #NodeJS #FullStack #Developer"`,
  },
  {
    id: "url",
    icon: "🔗",
    title: "URL Personalizada",
    urgency: "FÁCIL",
    urgencyColor: "#16a34a",
    time: "5 min",
    why: "Por defecto LinkedIn te da una URL llena de números: linkedin.com/in/carlos-1234567. Eso se ve poco profesional en el CV.",
    steps: [
      "Ve a tu perfil → 'Editar perfil público y URL' (esquina superior derecha)",
      "Cambia la URL a: linkedin.com/in/carlos-rojas o linkedin.com/in/carlosrojas-dev",
      "Si tu nombre está tomado, prueba: carlos-esteban-rojas, carlosrojas-fullstack",
      "Pon esta URL limpia en tu CV — se ve profesional",
    ],
    tip: "Esto toma literalmente 5 minutos y hace que el link en tu CV se vea limpio y confiable.",
    example: "linkedin.com/in/carlos-esteban-rojas",
  },
];

const urgencyOrder = { "PRIMERO": 0, "CRÍTICO": 1, "ALTO": 2, "NORMAL": 3, "FÁCIL": 4, "MEDIO": 5 };

export default function LinkedInGuide() {
  const [open, setOpen] = useState("foto");

  const sorted = [...sections].sort((a, b) => urgencyOrder[a.urgency] - urgencyOrder[b.urgency]);

  return (
    <div style={{
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      background: "#0a0f1e",
      minHeight: "100vh",
      color: "#e2e8f0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0a0f1e 0%, #0e1a35 60%, #0a0f1e 100%)",
        padding: "28px 24px 24px",
        borderBottom: "1px solid #1e3a5f",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: "-40px", right: "-40px",
          width: "250px", height: "250px",
          background: "radial-gradient(circle, #0a66c220 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ maxWidth: "820px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
            <span style={{ fontSize: "26px" }}>💼</span>
            <span style={{ fontSize: "11px", letterSpacing: "3px", color: "#0a66c2", fontWeight: 700, textTransform: "uppercase" }}>Guía Práctica</span>
          </div>
          <h1 style={{ fontSize: "clamp(20px, 4vw, 30px)", fontWeight: 800, margin: "0 0 8px", color: "#f8fafc" }}>
            Arma tu LinkedIn desde cero
          </h1>
          <p style={{ fontSize: "13px", color: "#64748b", margin: 0, lineHeight: 1.6, maxWidth: "520px" }}>
            Sigue este orden. Cada sección tiene qué hacer, cuánto tarda y un ejemplo real. En un fin de semana tienes un perfil que abre puertas.
          </p>

          {/* Stats bar */}
          <div style={{ display: "flex", gap: "20px", marginTop: "18px", flexWrap: "wrap" }}>
            {[
              { label: "Secciones", value: sections.length },
              { label: "Tiempo total", value: "~5 horas" },
              { label: "Impacto", value: "🔥 Alto" },
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: "6px", alignItems: "baseline" }}>
                <span style={{ fontSize: "20px", fontWeight: 800, color: "#0a66c2" }}>{s.value}</span>
                <span style={{ fontSize: "12px", color: "#475569" }}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "20px 24px 40px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {sorted.map((section) => {
            const isOpen = open === section.id;
            return (
              <div key={section.id} style={{
                background: "#0e1a2e",
                border: `1px solid ${isOpen ? "#0a66c2" : "#1e3a5f"}`,
                borderRadius: "12px",
                overflow: "hidden",
                transition: "border-color 0.2s",
              }}>
                <button
                  onClick={() => setOpen(isOpen ? null : section.id)}
                  style={{
                    width: "100%", background: "none", border: "none",
                    cursor: "pointer", padding: "15px 18px",
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    textAlign: "left", gap: "12px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flex: 1 }}>
                    <span style={{ fontSize: "20px" }}>{section.icon}</span>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: 700, color: "#f1f5f9", marginBottom: "3px" }}>
                        {section.title}
                      </div>
                      <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                        <span style={{
                          fontSize: "9px", fontWeight: 800, letterSpacing: "1px",
                          padding: "2px 7px", borderRadius: "4px",
                          color: section.urgencyColor,
                          background: section.urgencyColor + "18",
                        }}>{section.urgency}</span>
                        <span style={{ fontSize: "11px", color: "#475569" }}>⏱ {section.time}</span>
                      </div>
                    </div>
                  </div>
                  <span style={{
                    color: "#334155", fontSize: "16px",
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                  }}>▾</span>
                </button>

                {isOpen && (
                  <div style={{ padding: "0 18px 18px", borderTop: "1px solid #1e3a5f" }}>
                    {/* Why */}
                    <div style={{
                      margin: "14px 0",
                      padding: "10px 14px",
                      background: "#0a66c210",
                      borderLeft: "3px solid #0a66c2",
                      borderRadius: "0 6px 6px 0",
                      fontSize: "13px",
                      color: "#93c5fd",
                      lineHeight: 1.6,
                    }}>
                      <strong>¿Por qué importa?</strong> {section.why}
                    </div>

                    {/* Steps */}
                    <div style={{ marginBottom: "14px" }}>
                      <div style={{ fontSize: "10px", fontWeight: 700, color: "#475569", letterSpacing: "1px", marginBottom: "8px" }}>CÓMO HACERLO</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
                        {section.steps.map((step, i) => (
                          <div key={i} style={{ display: "flex", gap: "10px", fontSize: "13px", color: "#cbd5e1", lineHeight: 1.55 }}>
                            <span style={{
                              background: "#0a66c2", color: "white",
                              borderRadius: "50%", width: "18px", height: "18px",
                              display: "flex", alignItems: "center", justifyContent: "center",
                              fontSize: "10px", fontWeight: 700, flexShrink: 0, marginTop: "1px",
                            }}>{i + 1}</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tip */}
                    {section.tip && (
                      <div style={{
                        padding: "10px 14px", marginBottom: "14px",
                        background: "#16a34a12", border: "1px solid #16a34a30",
                        borderRadius: "8px", fontSize: "13px", color: "#86efac", lineHeight: 1.6,
                      }}>
                        💡 <strong>Tip:</strong> {section.tip}
                      </div>
                    )}

                    {/* Example */}
                    {section.example && (
                      <div>
                        <div style={{ fontSize: "10px", fontWeight: 700, color: "#475569", letterSpacing: "1px", marginBottom: "8px" }}>EJEMPLO REAL</div>
                        <div style={{
                          background: "#0a0f1e", border: "1px solid #1e3a5f",
                          borderRadius: "8px", padding: "12px 14px",
                          fontSize: "12px", color: "#94a3b8",
                          fontFamily: "monospace", lineHeight: 1.7,
                          whiteSpace: "pre-wrap",
                        }}>
                          {section.example}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final tip */}
        <div style={{
          marginTop: "24px",
          background: "linear-gradient(135deg, #0e1a35, #0a1628)",
          border: "1px solid #1e3a5f",
          borderRadius: "12px",
          padding: "20px",
          textAlign: "center",
        }}>
          <div style={{ fontSize: "28px", marginBottom: "8px" }}>🎯</div>
          <div style={{ fontSize: "15px", fontWeight: 700, color: "#f1f5f9", marginBottom: "6px" }}>
            El objetivo esta semana
          </div>
          <div style={{ fontSize: "13px", color: "#64748b", lineHeight: 1.7, maxWidth: "480px", margin: "0 auto" }}>
            Foto ✓ · Banner ✓ · Titular ✓ · About ✓ · Experiencia/Proyectos ✓ · Skills ✓ · URL limpia ✓<br />
            <span style={{ color: "#0a66c2", fontWeight: 600 }}>Con eso ya tienes un perfil que cualquier reclutador va a tomar en serio.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
