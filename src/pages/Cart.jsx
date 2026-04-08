// src/pages/Cart.jsx
import { useState } from "react";
import { useCart } from "../context/CartContext";
import dayjs from "dayjs";
import "dayjs/locale/id";
import { z } from "zod";

dayjs.locale("id");

const checkoutSchema = z.object({
  nama: z.string().min(3, "Nama minimal 3 karakter"),
  alamat: z.string().min(10, "Alamat terlalu pendek"),
  noTelepon: z.string().regex(/^08[0-9]{8,11}$/, "Nomor HP tidak valid"),
});

export default function Cart() {
  const { items, totalPrice, removeItem, clearCart } = useCart();
  const orderDate = dayjs().format("dddd, DD MMMM YYYY HH:mm");

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ nama: "", alamat: "", noTelepon: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    const result = checkoutSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSuccess(true);
    clearCart();
  };

  if (success) {
    return (
      <div style={{ textAlign: "center", padding: "3rem" }}>
        <h2>✅ Order Berhasil!</h2>
        <p>
          Terima kasih, <strong>{form.nama}</strong>!
        </p>
        <p>Pesanan akan dikirim ke: {form.alamat}</p>
        <p style={{ color: "#888", fontSize: "0.9rem" }}>📅 {orderDate}</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "3rem" }}>
        <h2>Keranjang Kosong</h2>
        <p>Belum ada produk di keranjang Anda.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Keranjang Belanja</h2>

      {items.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            padding: "1rem",
            borderBottom: "1px solid #eee",
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{ width: "60px", height: "60px", objectFit: "contain" }}
          />
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: "0 0 0.25rem" }}>{item.title}</h4>
            <p style={{ margin: 0, color: "#666" }}>
              ${item.price.toFixed(2)} x {item.quantity}
            </p>
          </div>
          <p style={{ fontWeight: "bold" }}>
            ${(item.price * item.quantity).toFixed(2)}
          </p>
          <button
            onClick={() => removeItem(item.id)}
            style={{
              background: "#e74c3c",
              color: "white",
              border: "none",
              padding: "0.5rem",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Hapus
          </button>
        </div>
      ))}

      <div style={{ marginTop: "1.5rem", textAlign: "right" }}>
        <h3>Total: ${totalPrice.toFixed(2)}</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            padding: "0.75rem 2rem",
            background: "#27AE60",
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          {showForm ? "Tutup Form" : "Checkout"}
        </button>
      </div>

      {showForm && (
        <div
          style={{
            marginTop: "2rem",
            borderTop: "2px solid #eee",
            paddingTop: "1.5rem",
          }}
        >
          <h3>Data Pengiriman</h3>

          {/* Tanggal order ada di dalam form */}
          <p
            style={{
              color: "#888",
              fontSize: "0.9rem",
              marginBottom: "1.5rem",
            }}
          >
            🕐 Tanggal Order: {orderDate}
          </p>

          <div style={{ marginBottom: "1rem" }}>
            <label>Nama Lengkap</label>
            <input
              name="nama"
              value={form.nama}
              onChange={handleChange}
              style={{
                display: "block",
                width: "100%",
                padding: "0.5rem",
                marginTop: "0.25rem",
              }}
            />
            {errors.nama && (
              <p style={{ color: "red", margin: "0.25rem 0 0" }}>
                {errors.nama}
              </p>
            )}
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <label>Alamat Pengiriman</label>
            <textarea
              name="alamat"
              value={form.alamat}
              onChange={handleChange}
              style={{
                display: "block",
                width: "100%",
                padding: "0.5rem",
                marginTop: "0.25rem",
              }}
            />
            {errors.alamat && (
              <p style={{ color: "red", margin: "0.25rem 0 0" }}>
                {errors.alamat}
              </p>
            )}
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label>Nomor Telepon</label>
            <input
              name="noTelepon"
              value={form.noTelepon}
              onChange={handleChange}
              placeholder="contoh: 08123456789"
              style={{
                display: "block",
                width: "100%",
                padding: "0.5rem",
                marginTop: "0.25rem",
              }}
            />
            {errors.noTelepon && (
              <p style={{ color: "red", margin: "0.25rem 0 0" }}>
                {errors.noTelepon}
              </p>
            )}
          </div>

          <button
            onClick={handleSubmit}
            style={{
              padding: "0.75rem 2rem",
              background: "#2980B9",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontSize: "1rem",
              cursor: "pointer",
            }}
          >
            Pesan Sekarang
          </button>
        </div>
      )}
    </div>
  );
}
