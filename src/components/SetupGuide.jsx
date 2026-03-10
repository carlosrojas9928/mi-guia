import { useState } from "react";

const steps = [
  {
    id: "git",
    icon: "🐙",
    title: "Git",
    subtitle: "Control de versiones",
    why: "Ya lo tienes instalado — usaste Git Bash. Solo verifica la versión.",
    os: "all",
    commands: [
      { label: "Verificar instalación", cmd: "git --version" },
      { label: "Configurar tu nombre", cmd: 'git config --global user.name "Carlos Rojas"' },
      { label: "Configurar tu email", cmd: 'git config --global user.email "carlosrojas9928@gmail.com"' },
    ],
    download: null,
    note: "✅ Ya instalado con Git Bash",
    done: false,
  },
  {
    id: "node",
    icon: "🟢",
    title: "Node.js",
    subtitle: "Entorno de ejecución JavaScript",
    why: "Ya lo tienes en v22.13.0. Solo verifica que npm también esté disponible.",
    os: "all",
    commands: [
      { label: "Verificar Node", cmd: "node --version" },
      { label: "Verificar npm", cmd: "npm --version" },
    ],
    download: null,
    note: "✅ Ya instalado — v22.13.0",
    done: false,
  },
  {
    id: "vscode",
    icon: "💙",
    title: "VS Code",
    subtitle: "Editor de código",
    why: "Ya lo tienes instalado. Vamos a agregarle las extensiones esenciales para el proyecto.",
    os: "all",
    commands: [
      { label: "Verificar instalación", cmd: "code --version" },
    ],
    download: null,
    note: "✅ Ya instalado",
    done: false,
    extensions: [
      { name: "ESLint", id: "dbaeumer.vscode-eslint", desc: "Detecta errores en tu código en tiempo real" },
      { name: "Prettier", id: "esbenp.prettier-vscode", desc: "Formatea el código automáticamente al guardar" },
      { name: "Tailwind CSS IntelliSense", id: "bradlc.vscode-tailwindcss", desc: "Autocomplete para clases de Tailwind" },
      { name: "TypeScript Importer", id: "pmneo.tsimporter", desc: "Auto-importa módulos TypeScript" },
      { name: "Prisma", id: "Prisma.prisma", desc: "Syntax highlighting para archivos .prisma" },
      { name: "Thunder Client", id: "rangav.vscode-thunder-client", desc: "Probar APIs REST desde VS Code (como Postman)" },
      { name: "GitLens", id: "eamodio.gitlens", desc: "Ver historial de git línea por línea" },
      { name: "Auto Rename Tag", id: "formulahendry.auto-rename-tag", desc: "Renombra etiquetas HTML/JSX automáticamente" },
      { name: "Path Intellisense", id: "christian-kohler.path-intellisense", desc: "Autocomplete de rutas de archivos" },
      { name: "Error Lens", id: "usernamehw.errorlens", desc: "Muestra errores inline directamente en el código" },
    ],
  },
  {
    id: "pnpm",
    icon: "📦",
    title: "pnpm",
    subtitle: "Gestor de paquetes rápido",
    why: "Es como npm pero más rápido y eficiente. Lo usarás para instalar dependencias en el proyecto.",
    os: "all",
    commands: [
      { label: "Instalar pnpm globalmente", cmd: "npm install -g pnpm" },
      { label: "Verificar instalación", cmd: "pnpm --version" },
    ],
    download: null,
    note: null,
    done: false,
  },
  {
    id: "postgres",
    icon: "🐘",
    title: "PostgreSQL",
    subtitle: "Base de datos principal",
    why: "La base de datos donde se guardarán usuarios, cursos, pagos y todo lo de KNORIX.",
    os: "windows",
    commands: [
      { label: "Verificar si ya está instalado", cmd: "psql --version" },
      { label: "Acceder a PostgreSQL", cmd: "psql -U postgres" },
    ],
    download: { label: "Descargar PostgreSQL 16", url: "https://www.postgresql.org/download/windows/" },
    note: "Durante la instalación: recuerda bien la contraseña que pongas para el usuario 'postgres'",
    done: false,
  },
  {
    id: "dbeaver",
    icon: "🦫",
    title: "DBeaver",
    subtitle: "Cliente visual de base de datos",
    why: "Te permite ver y manejar tu base de datos con interfaz gráfica. Mucho más fácil que usar la terminal para gestionar tablas.",
    os: "windows",
    commands: [],
    download: { label: "Descargar DBeaver Community (gratis)", url: "https://dbeaver.io/download/" },
    note: "Después de instalar: conecta a PostgreSQL con host=localhost, port=5432, user=postgres y tu contraseña",
    done: false,
  },
  {
    id: "github",
    icon: "🐱",
    title: "Cuenta GitHub",
    subtitle: "Repositorio del proyecto",
    why: "Donde vivirá el código de KNORIX. También es tu portafolio — todo reclutador lo va a revisar.",
    os: "all",
    commands: [
      { label: "Verificar conexión con GitHub", cmd: "ssh -T git@github.com" },
    ],
    download: { label: "Crear cuenta en GitHub", url: "https://github.com" },
    note: "Si ya tienes cuenta, configura SSH keys para no tener que poner usuario/contraseña cada vez que hagas push",
    done: false,
    extra: [
      "Ve a github.com/settings/keys",
      'En Git Bash ejecuta: ssh-keygen -t ed25519 -C "carlosrojas9928@gmail.com"',
      "Presiona Enter en todo (sin contraseña está bien)",
      'Copia la clave: cat ~/.ssh/id_ed25519.pub',
      "Pégala en GitHub → Settings → SSH Keys → New SSH Key",
    ],
  },
  {
    id: "structure",
    icon: "🏗️",
    title: "Estructura del Proyecto",
    subtitle: "Crear el monorepo de KNORIX",
    why: "Un monorepo tiene frontend y backend en la misma carpeta. Más fácil de manejar para un developer solo.",
    os: "all",
    commands: [
      { label: "1. Crear carpeta raíz", cmd: "mkdir knorix && cd knorix" },
      { label: "2. Iniciar git", cmd: "git init" },
      { label: "3. Crear el frontend con NextJS", cmd: "pnpm create next-app frontend --typescript --tailwind --eslint --app --src-dir --import-alias '@/*'" },
      { label: "4. Entrar al frontend", cmd: "cd frontend" },
      { label: "5. Instalar ShadCN", cmd: "pnpm dlx shadcn@latest init" },
      { label: "6. Volver a raíz y crear backend", cmd: "cd .. && pnpm dlx @nestjs/cli new backend" },
      { label: "7. Verificar que todo corre (frontend)", cmd: "cd frontend && pnpm dev" },
    ],
    download: null,
    note: "Al crear NextJS te va a preguntar varias cosas — selecciona Yes en todo excepto en 'Would you like to use Turbopack?' que puedes dejar en No por ahora.",
    done: false,
  },
];

const TEAL = "#0fccb0";
const GOLD = "#e8c547";
const INK = "#0a0a0f";

export default function SetupGuide() {
  const [done, setDone] = useState({});
  const [open, setOpen] = useState("git");
  const [copied, setCopied] = useState(null);

  const totalDone = Object.values(done).filter(Boolean).length;

  const copy = (cmd, id) => {
    navigator.clipboard.writeText(cmd);
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#080d1a", minHeight: "100vh", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #080d1a, #0d1525)", padding: "28px 24px 0", borderBottom: "1px solid #1e2d4a" }}>
        <div style={{ maxWidth: "820px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
            <span style={{ fontSize: "11px", letterSpacing: "3px", color: TEAL, fontWeight: 700 }}>KNORIX · SETUP</span>
          </div>
          <h1 style={{ fontSize: "clamp(20px, 4vw, 30px)", fontWeight: 800, margin: "0 0 6px", color: "#f8fafc" }}>
            🛠️ Configura tu entorno de desarrollo
          </h1>
          <p style={{ fontSize: "13px", color: "#64748b", margin: "0 0 20px", lineHeight: 1.6 }}>
            Sigue cada paso en orden. Al final tendrás el proyecto KNORIX corriendo en tu máquina.
          </p>

          {/* Progress */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <div style={{ flex: 1, height: "6px", background: "#1e2d4a", borderRadius: "3px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(totalDone / steps.length) * 100}%`, background: `linear-gradient(90deg, ${TEAL}, ${GOLD})`, borderRadius: "3px", transition: "width 0.4s" }} />
            </div>
            <span style={{ fontSize: "12px", color: "#64748b", whiteSpace: "nowrap" }}>{totalDone}/{steps.length} pasos</span>
          </div>

          {/* Step tabs */}
          <div style={{ display: "flex", gap: "4px", overflowX: "auto", paddingBottom: "0" }}>
            {steps.map(s => (
              <button key={s.id} onClick={() => setOpen(s.id)} style={{
                padding: "8px 14px", border: "none", borderRadius: "8px 8px 0 0", cursor: "pointer",
                fontWeight: 700, fontSize: "11px", whiteSpace: "nowrap", transition: "all 0.2s",
                background: open === s.id ? "#0f172a" : "transparent",
                color: done[s.id] ? TEAL : open === s.id ? GOLD : "#475569",
                borderBottom: open === s.id ? `3px solid ${GOLD}` : "3px solid transparent",
              }}>
                {done[s.id] ? "✓ " : ""}{s.icon} {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "24px" }}>
        {steps.filter(s => s.id === open).map(step => (
          <div key={step.id}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "28px" }}>{step.icon}</span>
                  <div>
                    <h2 style={{ fontSize: "20px", fontWeight: 800, color: "#f1f5f9", margin: 0 }}>{step.title}</h2>
                    <div style={{ fontSize: "12px", color: "#475569" }}>{step.subtitle}</div>
                  </div>
                </div>
              </div>
              <button onClick={() => setDone(d => ({ ...d, [step.id]: !d[step.id] }))} style={{
                padding: "8px 20px", border: "none", borderRadius: "8px", cursor: "pointer",
                fontWeight: 700, fontSize: "12px", fontFamily: "inherit",
                background: done[step.id] ? "#16a34a" : "#1e2d4a",
                color: done[step.id] ? "white" : "#64748b",
                transition: "all 0.2s",
              }}>
                {done[step.id] ? "✓ Completado" : "Marcar como listo"}
              </button>
            </div>

            {/* Why */}
            <div style={{ background: "#0e1628", border: `1px solid ${TEAL}30`, borderLeft: `3px solid ${TEAL}`, borderRadius: "0 8px 8px 0", padding: "12px 16px", marginBottom: "20px", fontSize: "13px", color: "#93c5fd", lineHeight: 1.6 }}>
              💡 {step.why}
            </div>

            {/* Note */}
            {step.note && (
              <div style={{ background: "#GOLD10", border: `1px solid ${GOLD}30`, borderRadius: "8px", padding: "10px 14px", marginBottom: "20px", fontSize: "12px", color: "#fde68a", lineHeight: 1.6 }}>
                ⚠️ {step.note}
              </div>
            )}

            {/* Download */}
            {step.download && (
              <a href={step.download.url} target="_blank" rel="noopener noreferrer" style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "10px 20px", background: GOLD, color: INK,
                borderRadius: "8px", textDecoration: "none", fontWeight: 700,
                fontSize: "13px", marginBottom: "20px", transition: "transform 0.2s",
              }}>
                ⬇️ {step.download.label}
              </a>
            )}

            {/* Commands */}
            {step.commands.length > 0 && (
              <div style={{ marginBottom: "20px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#475569", letterSpacing: "1px", marginBottom: "10px" }}>COMANDOS EN GIT BASH</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {step.commands.map((c, i) => (
                    <div key={i} style={{ background: "#0a0f1e", border: "1px solid #1e2d4a", borderRadius: "8px", overflow: "hidden" }}>
                      <div style={{ padding: "6px 14px", background: "#0e1628", fontSize: "10px", color: "#475569", fontWeight: 600, letterSpacing: "0.5px" }}>{c.label}</div>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", gap: "12px" }}>
                        <code style={{ fontSize: "13px", color: TEAL, fontFamily: "monospace", flex: 1, wordBreak: "break-all" }}>{c.cmd}</code>
                        <button onClick={() => copy(c.cmd, `${step.id}-${i}`)} style={{
                          padding: "4px 12px", border: `1px solid #1e2d4a`, borderRadius: "6px",
                          background: "transparent", color: copied === `${step.id}-${i}` ? TEAL : "#475569",
                          cursor: "pointer", fontSize: "11px", fontWeight: 600, fontFamily: "inherit",
                          whiteSpace: "nowrap", transition: "all 0.2s", flexShrink: 0,
                        }}>
                          {copied === `${step.id}-${i}` ? "✓ Copiado" : "Copiar"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Extensions */}
            {step.extensions && (
              <div style={{ marginBottom: "20px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#475569", letterSpacing: "1px", marginBottom: "10px" }}>EXTENSIONES PARA VS CODE</div>
                <p style={{ fontSize: "12px", color: "#475569", marginBottom: "12px", lineHeight: 1.6 }}>
                  En VS Code presiona <kbd style={{ background: "#1e2d4a", padding: "2px 6px", borderRadius: "4px", fontSize: "11px" }}>Ctrl + Shift + X</kbd> y busca cada una por nombre:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "8px" }}>
                  {step.extensions.map((ext, i) => (
                    <div key={i} style={{ background: "#0a0f1e", border: "1px solid #1e2d4a", borderRadius: "8px", padding: "10px 14px" }}>
                      <div style={{ fontSize: "13px", fontWeight: 700, color: GOLD, marginBottom: "3px" }}>{ext.name}</div>
                      <div style={{ fontSize: "11px", color: "#475569", marginBottom: "4px" }}>{ext.desc}</div>
                      <code style={{ fontSize: "10px", color: "#334155" }}>{ext.id}</code>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SSH Extra */}
            {step.extra && (
              <div style={{ marginBottom: "20px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#475569", letterSpacing: "1px", marginBottom: "10px" }}>CONFIGURAR SSH KEY (una sola vez)</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {step.extra.map((e, i) => (
                    <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <span style={{ background: TEAL, color: INK, borderRadius: "50%", width: "20px", height: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 800, flexShrink: 0, marginTop: "1px" }}>{i + 1}</span>
                      <code style={{ fontSize: "12px", color: "#94a3b8", fontFamily: "monospace", lineHeight: 1.6, background: "#0a0f1e", padding: "6px 10px", borderRadius: "6px", flex: 1, wordBreak: "break-all" }}>{e}</code>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Structure special note */}
            {step.id === "structure" && (
              <div style={{ background: "#0e1628", border: `1px solid ${GOLD}30`, borderRadius: "12px", padding: "16px 20px", marginTop: "8px" }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: GOLD, marginBottom: "10px" }}>📁 Estructura final del proyecto</div>
                <pre style={{ fontSize: "12px", color: "#64748b", fontFamily: "monospace", lineHeight: 1.8, margin: 0 }}>
{`knorix/
├── frontend/          ← NextJS + TypeScript + Tailwind + ShadCN
│   ├── src/
│   │   ├── app/       ← Rutas (App Router)
│   │   ├── components/
│   │   └── lib/
│   └── package.json
├── backend/           ← NestJS + TypeScript
│   ├── src/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── courses/
│   │   └── main.ts
│   └── package.json
└── README.md`}
                </pre>
              </div>
            )}

            {/* Navigation */}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "28px", paddingTop: "20px", borderTop: "1px solid #1e2d4a" }}>
              <button
                onClick={() => { const idx = steps.findIndex(s => s.id === open); if (idx > 0) setOpen(steps[idx - 1].id); }}
                disabled={steps.findIndex(s => s.id === open) === 0}
                style={{ padding: "10px 20px", border: "1px solid #1e2d4a", borderRadius: "8px", background: "transparent", color: "#64748b", cursor: "pointer", fontSize: "13px", fontFamily: "inherit", opacity: steps.findIndex(s => s.id === open) === 0 ? 0.3 : 1 }}
              >
                ← Anterior
              </button>
              <button
                onClick={() => {
                  setDone(d => ({ ...d, [open]: true }));
                  const idx = steps.findIndex(s => s.id === open);
                  if (idx < steps.length - 1) setOpen(steps[idx + 1].id);
                }}
                disabled={steps.findIndex(s => s.id === open) === steps.length - 1}
                style={{ padding: "10px 24px", border: "none", borderRadius: "8px", background: GOLD, color: INK, cursor: "pointer", fontSize: "13px", fontWeight: 700, fontFamily: "inherit", opacity: steps.findIndex(s => s.id === open) === steps.length - 1 ? 0.3 : 1 }}
              >
                Listo, siguiente →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
