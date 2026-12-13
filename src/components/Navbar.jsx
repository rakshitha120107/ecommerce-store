
import { Link, NavLink } from "react-router-dom";

function Navbar({ cartCount, wishlistCount }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">ShopEase<span>.</span></Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/wishlist">Wishlist ({wishlistCount})</NavLink>
        <NavLink to="/cart">Cart ({cartCount})</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
