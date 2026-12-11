// Week 12, Monday class: practice challenge
import { useState } from 'react';
import { won } from '../format';

const items = [
  { id: 1, name: '커피', price: 4500 },
  { id: 2, name: '샌드위치', price: 7000 },
  { id: 3, name: '물', price: 1000 },
];

function ShoppingCart() {
  // Item id -> quantity, for example { 1: 2, 3: 1 }
  const [quantities, setQuantities] = useState({});

  const change = (id, step) =>
    setQuantities((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + step) }));

  const total = items.reduce((sum, item) => sum + item.price * (quantities[item.id] || 0), 0);

  return (
    <div>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} ({won(item.price)}){' '}
            <button type="button" aria-label={`Decrease ${item.name}`} onClick={() => change(item.id, -1)}>−</button>{' '}
            {quantities[item.id] || 0}{' '}
            <button type="button" aria-label={`Increase ${item.name}`} onClick={() => change(item.id, 1)}>+</button>
          </li>
        ))}
      </ul>
      <p className="total">Total: {won(total)}</p>
    </div>
  );
}

export default ShoppingCart;
