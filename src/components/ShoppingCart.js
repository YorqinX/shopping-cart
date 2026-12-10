import { useState } from 'react';
import products from '../products';
import ProductList from './ProductList';
import Cart from './Cart';

function ShoppingCart() {
  // State lives here because both the product list and the cart use it.
  const [cart, setCart] = useState([]);

  const addItem = (product) =>
    setCart((prev) => [...prev, { ...product, quantity: 1 }]);

  const removeItem = (id) =>
    setCart((prev) => prev.filter((item) => item.id !== id));

  // Going below 1 removes the item from the cart.
  const changeQuantity = (id, change) =>
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + change } : item))
        .filter((item) => item.quantity > 0)
    );

  return (
    <div className="layout">
      <ProductList products={products} cart={cart} onAdd={addItem} onRemove={removeItem} />
      <Cart cart={cart} onChangeQuantity={changeQuantity} onRemove={removeItem} />
    </div>
  );
}

export default ShoppingCart;
