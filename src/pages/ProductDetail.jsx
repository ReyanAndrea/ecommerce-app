// src/pages/ProductDetail.jsx
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";

export default function ProductDetail() {
  const { id } = useParams(); // Ambil ID dari URL parameter
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000); // Reset setelah 2 detik
  };

  if (loading) return <Loading />;
  if (error)
    return <p style={{ color: "red", padding: "2rem" }}>Error: {error}</p>;
  if (!product) return null;

  // Render bintang rating
  const renderStars = (rate) => {
    const fullStars = Math.floor(rate);
    const hasHalf = rate % 1 >= 0.5;
    return (
      "★".repeat(fullStars) +
      (hasHalf ? "½" : "") +
      "☆".repeat(5 - fullStars - (hasHalf ? 1 : 0))
    );
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
      {/* Breadcrumb navigasi */}
      <nav
        style={{ marginBottom: "1.5rem", fontSize: "0.9rem", color: "#888" }}
      >
        <Link to="/" style={{ color: "#1B4F72", textDecoration: "none" }}>
          Home
        </Link>
        <span style={{ margin: "0 0.5rem" }}>/</span>
        <span style={{ textTransform: "capitalize" }}>{product.category}</span>
        <span style={{ margin: "0 0.5rem" }}>/</span>
        <span style={{ color: "#333" }}>
          {product.title.substring(0, 40)}...
        </span>
      </nav>

      {/* Konten detail produk */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3rem",
          alignItems: "start",
        }}
      >
        {/* Gambar produk */}
        <div
          style={{
            background: "#f9f9f9",
            borderRadius: "12px",
            padding: "2rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "350px",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              maxWidth: "100%",
              maxHeight: "300px",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Info produk */}
        <div>
          {/* Badge kategori */}
          <span
            style={{
              background: "#EBF5FB",
              color: "#1B4F72",
              padding: "0.25rem 0.75rem",
              borderRadius: "20px",
              fontSize: "0.8rem",
              textTransform: "capitalize",
              fontWeight: "600",
            }}
          >
            {product.category}
          </span>

          <h1
            style={{
              fontSize: "1.4rem",
              marginTop: "1rem",
              marginBottom: "0.5rem",
              lineHeight: 1.4,
            }}
          >
            {product.title}
          </h1>

          {/* Rating */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "1rem",
            }}
          >
            <span style={{ color: "#F39C12", fontSize: "1.2rem" }}>
              {renderStars(product.rating?.rate ?? 0)}
            </span>
            <span style={{ color: "#888", fontSize: "0.9rem" }}>
              {product.rating?.rate} ({product.rating?.count} ulasan)
            </span>
          </div>

          {/* Harga */}
          <p
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "#E67E22",
              margin: "0 0 1.5rem",
            }}
          >
            ${product.price.toFixed(2)}
          </p>

          {/* Deskripsi */}
          <div style={{ marginBottom: "2rem" }}>
            <h3
              style={{
                fontSize: "1rem",
                marginBottom: "0.5rem",
                color: "#333",
              }}
            >
              Deskripsi Produk
            </h3>
            <p style={{ color: "#555", lineHeight: 1.7, fontSize: "0.95rem" }}>
              {product.description}
            </p>
          </div>

          {/* Tombol aksi */}
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={handleAddToCart}
              style={{
                flex: 1,
                padding: "0.85rem 1.5rem",
                background: added ? "#27AE60" : "#1B4F72",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "1rem",
                cursor: "pointer",
                transition: "background 0.3s",
                fontWeight: "600",
              }}
            >
              {added ? "✓ Ditambahkan!" : "+ Tambah ke Keranjang"}
            </button>
            <Link
              to="/cart"
              style={{
                padding: "0.85rem 1.5rem",
                background: "#EBF5FB",
                color: "#1B4F72",
                borderRadius: "8px",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: "600",
                whiteSpace: "nowrap",
              }}
            >
              Lihat Keranjang
            </Link>
          </div>
        </div>
      </div>

      {/* Tombol kembali */}
      <div style={{ marginTop: "2.5rem" }}>
        <Link
          to="/"
          style={{
            color: "#1B4F72",
            textDecoration: "none",
            fontSize: "0.95rem",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.3rem",
          }}
        >
          ← Kembali ke Katalog
        </Link>
      </div>
    </div>
  );
}
