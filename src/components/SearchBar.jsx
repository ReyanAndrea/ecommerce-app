// src/components/SearchBar.jsx
// Komponen reusable untuk pencarian produk berdasarkan nama

export default function SearchBar({
  value,
  onChange,
  placeholder = "Cari produk...",
}) {
  return (
    <div style={{ position: "relative", marginBottom: "1.5rem" }}>
      {/* Icon pencarian */}
      <span
        style={{
          position: "absolute",
          left: "1rem",
          top: "50%",
          transform: "translateY(-50%)",
          color: "#888",
          fontSize: "1.1rem",
          pointerEvents: "none",
        }}
      >
        🔍
      </span>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: "100%",
          padding: "0.75rem 1rem 0.75rem 2.8rem",
          fontSize: "1rem",
          border: "2px solid #D6EAF8",
          borderRadius: "8px",
          outline: "none",
          boxSizing: "border-box",
          transition: "border-color 0.2s",
          color: "#333",
          background: "#FAFAFA",
        }}
        onFocus={(e) => (e.target.style.borderColor = "#1B4F72")}
        onBlur={(e) => (e.target.style.borderColor = "#D6EAF8")}
      />

      {/* Tombol clear jika ada teks */}
      {value && (
        <button
          onClick={() => onChange("")}
          style={{
            position: "absolute",
            right: "0.75rem",
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#888",
            fontSize: "1.2rem",
            lineHeight: 1,
            padding: "0.2rem",
          }}
          title="Hapus pencarian"
        >
          ×
        </button>
      )}
    </div>
  );
}
