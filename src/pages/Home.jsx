
import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";

function Home({ addToCart, wishlist, toggleWishlist }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 8;

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://fakestoreapi.com/products", {
      signal: controller.signal
    })
      .then(res => {
        if (!res.ok) throw new Error("Could not load products");
        return res.json();
      })
      .then(data => setProducts(data))
      .catch(err => {
        if (err.name !== "AbortError") {
          setError("Unable to load products. Please try again.");
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  const categories = [...new Set(products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    let result = products.filter(product =>
      product.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "all" || product.category === category)
    );

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }, [products, search, category, sort]);

  const totalPages = Math.ceil(filteredProducts.length / perPage);
  const visibleProducts = filteredProducts.slice(
    (page - 1) * perPage,
    page * perPage
  );

  useEffect(() => {
    setPage(1);
  }, [search, category, sort]);

  if (loading) return <div className="status">Loading products...</div>;
  if (error) return <div className="status error">{error}</div>;

  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">YOUR STYLE. YOUR CHOICE.</p>
          <h1>Find products<br />you'll love.</h1>
          <p>Discover quality products for every part of your life.</p>
          <a href="#products" className="hero-btn">Explore Collection</a>
        </div>
        <div className="hero-decoration">S</div>
      </section>

      <main className="container" id="products">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Explore Products</h2>
          </div>
          <span>{filteredProducts.length} products</span>
        </div>

        <div className="filters">
          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {visibleProducts.length ? (
          <div className="product-grid">
            {visibleProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
                wishlist={wishlist}
                toggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="status">No matching products found.</div>
        )}

        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>
              Previous
            </button>
            <span>Page {page} of {totalPages}</span>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        )}
      </main>
    </>
  );
}

export default Home;
