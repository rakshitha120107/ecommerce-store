
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function Wishlist({ wishlist, addToCart, toggleWishlist }) {
  return (
    <main className="container">
      <h1 className="page-title">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="empty-state">
          <p>Your wishlist is empty.</p>
          <Link to="/" className="hero-btn">Explore Products</Link>
        </div>
      ) : (
        <div className="product-grid">
          {wishlist.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          ))}
        </div>
      )}
    </main>
  );
}

export default Wishlist;
