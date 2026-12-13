
import { Link } from "react-router-dom";

function Cart({ cart, increase, decrease, removeFromCart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  if (cart.length === 0) {
    return (
      <main className="container empty-state">
        <h1>Your cart is empty</h1>
        <p>Find something you'll love in our collection.</p>
        <Link to="/" className="hero-btn">Continue Shopping</Link>
      </main>
    );
  }

  return (
    <main className="container">
      <h1 className="page-title">Your Shopping Cart</h1>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p>${item.price.toFixed(2)}</p>

                <div className="quantity">
                  <button onClick={() => decrease(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increase(item.id)}>+</button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>

              <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            </article>
          ))}
        </div>

        <aside className="summary">
          <h2>Order Summary</h2>
          <p>Subtotal <strong>${total.toFixed(2)}</strong></p>
          <p>Shipping <strong>Free</strong></p>
          <hr />
          <h3>Total <span>${total.toFixed(2)}</span></h3>
          <button
            className="primary-btn full-btn"
            onClick={() => alert("Checkout demo: no real payment is processed.")}
          >
            Proceed to Checkout
          </button>
          <Link to="/" className="continue-link">Continue Shopping</Link>
        </aside>
      </div>
    </main>
  );
}

export default Cart;
