import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/products`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not reach the API. Check VITE_API_URL.");
        setLoading(false);
      });
  }, []);

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product._id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { productId: product._id, name: product.name, price: product.price, quantity: 1 }];
    });
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <h1>RetailConnect</h1>
      <p style={{ color: "#555" }}>E-commerce & order management demo (MERN stack)</p>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {loading && <p>Loading products…</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        {products.map((p) => (
          <div key={p._id} style={{ border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p><strong>${p.price}</strong> · {p.stock} in stock</p>
            <button onClick={() => addToCart(p)}>Add to cart</button>
          </div>
        ))}
      </div>

      {!loading && products.length === 0 && !error && (
        <p>No products yet — add some via POST /api/products (admin token required).</p>
      )}

      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((i) => (
            <li key={i.productId}>{i.name} × {i.quantity} — ${i.price * i.quantity}</li>
          ))}
        </ul>
      )}
      <p><strong>Total: ${total.toFixed(2)}</strong></p>
    </div>
  );
}
