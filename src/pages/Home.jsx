// src/pages/Home.jsx
import { useState, useEffect } from "react";
import { getProducts, getCategories } from "../services/api";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import SearchBar from "../components/SearchBar"; // Import komponen SearchBar

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState(""); // State untuk pencarian
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Filter produk berdasarkan KATEGORI dan NAMA (search query)
  const filteredProducts = products.filter((p) => {
    const matchCategory =
      selectedCategory === "all" || p.category === selectedCategory;
    const matchSearch = p.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  if (loading) return <Loading />;
  if (error)
    return <p style={{ color: "red", padding: "2rem" }}>Error: {error}</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ marginBottom: "1.5rem" }}>Katalog Produk</h2>

      {/* Komponen SearchBar */}
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Cari nama produk..."
      />

      {/* Filter Kategori */}
      <div
        style={{
          marginBottom: "1.5rem",
          display: "flex",
          gap: "0.5rem",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => setSelectedCategory("all")}
          style={{
            padding: "0.5rem 1rem",
            background: selectedCategory === "all" ? "#1B4F72" : "#EBF5FB",
            color: selectedCategory === "all" ? "white" : "#1B4F72",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer",
          }}
        >
          Semua
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "0.5rem 1rem",
              background: selectedCategory === cat ? "#1B4F72" : "#EBF5FB",
              color: selectedCategory === cat ? "white" : "#1B4F72",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
              textTransform: "capitalize",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Info jumlah hasil */}
      <p style={{ color: "#888", marginBottom: "1rem", fontSize: "0.9rem" }}>
        Menampilkan {filteredProducts.length} produk
        {searchQuery && ` untuk "${searchQuery}"`}
        {selectedCategory !== "all" && ` dalam kategori "${selectedCategory}"`}
      </p>

      {/* Pesan jika tidak ada hasil */}
      {filteredProducts.length === 0 && (
        <div style={{ textAlign: "center", padding: "3rem", color: "#888" }}>
          <p style={{ fontSize: "1.2rem" }}>😕 Produk tidak ditemukan</p>
          <p>Coba kata kunci atau kategori lain</p>
        </div>
      )}

      {/* Grid Produk */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
