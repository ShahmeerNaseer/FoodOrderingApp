function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
}) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="cart-title">Shopping Cart</h1>

      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <div>
            <h3>{item.name}</h3>
            <p>Rs {item.price}</p>
          </div>

          <div className="quantity-controls">
            <button onClick={() => decreaseQuantity(item.id)}>
              -
            </button>

            <span>{item.quantity}</span>

            <button onClick={() => increaseQuantity(item.id)}>
              +
            </button>

            <button
              className="remove-btn"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="total-section">
        <h2>Total Bill: Rs {total}</h2>
      </div>
    </div>
  );
}

export default Cart;