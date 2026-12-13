
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart, wishlist, toggleWishlist }) {
  const saved = wishlist.some(item => item.id === product.id);

  return (
    <article className="product-card">
      <button
        className={`wishlist-btn ${saved ? "saved" : ""}`}
        onClick={() => toggleWishlist(product)}
        aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      >
        {saved ? "♥" : "♡"}
      </button>

      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image">
          <img src={product.image} alt={product.title} loading="lazy" />
        </div>
        <p className="category">{product.category}</p>
        <h3>{product.title}</h3>
      </Link>

      <div className="product-bottom">
        <strong>${product.price.toFixed(2)}</strong>
        <span>⭐ {product.rating?.rate ?? "N/A"}</span>
      </div>

      <button className="primary-btn full-btn" onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </article>
  );
}

export default ProductCard;
