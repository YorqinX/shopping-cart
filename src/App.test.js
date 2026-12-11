import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const click = (name) => fireEvent.click(screen.getByRole('button', { name }));

test('adds items, changes quantity and updates the total', () => {
  render(<App />);
  click('Add to cart Pen');
  click('Increase Pen');
  expect(screen.getByText('Total: ₩3,000')).toBeInTheDocument();
  click('Decrease Pen');
  click('Decrease Pen');
  expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  click('Add to cart Mug');
  click('Remove Mug');
  // The homework cart is first; the challenge cart (hidden) shows a total too.
  expect(screen.getAllByText('Total: ₩0')[0]).toBeInTheDocument();
});
