
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import NotFound from "./pages/NotFound";
import { CartProvider, useCart } from "./context/CartContext";

function AppContent() {
  const {
    cart, wishlist, addToCart, increase, decrease,
    removeFromCart, toggleWishlist, cartCount
  } = useCart();

  return (
    <>
      <Navbar cartCount={cartCount} wishlistCount={wishlist.length} />

      <Routes>
        <Route path="/" element={
          <Home addToCart={addToCart} wishlist={wishlist}
            toggleWishlist={toggleWishlist} />
        } />

        <Route path="/product/:id" element={
          <ProductDetails addToCart={addToCart} />
        } />

        <Route path="/cart" element={
          <Cart cart={cart} increase={increase} decrease={decrease}
            removeFromCart={removeFromCart} />
        } />

        <Route path="/wishlist" element={
          <Wishlist wishlist={wishlist} addToCart={addToCart}
            toggleWishlist={toggleWishlist} />
        } />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="footer">
        <h2>ShopEase<span>.</span></h2>
        <p>Discover products. Shop with ease.</p>
        <p>© 2026 ShopEase. Academic project.</p>
      </footer>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
