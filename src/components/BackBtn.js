import { useNavigate } from "react-router-dom";

export default function BackBtn() {
  const navigate = useNavigate();
  return (
    <div style={{ position: "fixed", top: 12, left: 12, zIndex: 9999 }}>
      <button
        onClick={() => navigate("/")}
        style={{
          padding: "7px 16px",
          background: "#0e1120",
          border: "1px solid #1f2438",
          borderRadius: 8,
          color: "#9ca3af",
          cursor: "pointer",
          fontSize: 12,
          fontFamily: "inherit",
          fontWeight: 600,
          transition: "border-color 0.2s",
        }}
        onMouseEnter={e => (e.currentTarget.style.borderColor = "#f0c040")}
        onMouseLeave={e => (e.currentTarget.style.borderColor = "#1f2438")}
      >
        ← Volver al inicio
      </button>
    </div>
  );
}
