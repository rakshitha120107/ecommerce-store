
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://fakestoreapi.com/products/${id}`, {
      signal: controller.signal
    })
      .then(res => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then(data => setProduct(data))
      .catch(err => {
        if (err.name !== "AbortError") setError("Unable to load this product.");
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [id]);

  if (loading) return <div className="status">Loading product...</div>;
  if (error || !product) {
    return <div className="status">{error || "Product not found."}</div>;
  }

  return (
    <main className="container">
      <Link to="/" className="back-link">← Back to products</Link>

      <section className="details-layout">
        <div className="details-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="details-info">
          <p className="category">{product.category}</p>
          <h1>{product.title}</h1>
          <p className="rating">⭐ {product.rating?.rate} ({product.rating?.count} reviews)</p>
          <h2>${product.price.toFixed(2)}</h2>
          <p className="description">{product.description}</p>
          <button className="primary-btn" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;
