import { won } from '../format';

function Cart({ cart, onChangeQuantity, onRemove }) {
  // The total is computed from state, so it is not stored separately.
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <aside className="cart" aria-labelledby="cart-title">
      <h2 id="cart-title">Cart</h2>
      {cart.length === 0 && <p>Your cart is empty.</p>}
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>
            <span>{won(item.price * item.quantity)}</span>
            <div className="quantity">
              <button type="button" aria-label={`Decrease ${item.name}`} onClick={() => onChangeQuantity(item.id, -1)}>-</button>
              <span>{item.quantity}</span>
              <button type="button" aria-label={`Increase ${item.name}`} onClick={() => onChangeQuantity(item.id, 1)}>+</button>
              <button type="button" aria-label={`Delete ${item.name}`} onClick={() => onRemove(item.id)}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
      <p className="total" aria-live="polite">Total: {won(total)}</p>
    </aside>
  );
}

export default Cart;
