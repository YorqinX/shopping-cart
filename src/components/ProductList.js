import { won } from '../format';

function ProductList({ products, cart, onAdd, onRemove }) {
  return (
    <section aria-labelledby="products-title">
      <h2 id="products-title">Products</h2>
      <ul className="products">
        {products.map((product) => {
          const inCart = cart.some((item) => item.id === product.id);
          return (
            <li key={product.id} className="product">
              <img src={product.image} alt={product.name} width="200" height="200" />
              <h3>{product.name}</h3>
              <p>{won(product.price)}</p>
              <button type="button" onClick={() => (inCart ? onRemove(product.id) : onAdd(product))}>
                {inCart ? 'Remove' : 'Add to cart'}
                <span className="sr-only"> {product.name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ProductList;
