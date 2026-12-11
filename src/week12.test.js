import { fireEvent, render, screen } from '@testing-library/react';
import Exercises from './week12/Exercises';
import ShoppingCart from './week12/ShoppingCart';

const click = (name) => fireEvent.click(screen.getByRole('button', { name }));

test('exercises: toggle, tasks and total score', () => {
  render(<Exercises />);
  click('Show details');
  expect(screen.getByText(/dynamic UIs/)).toBeInTheDocument();
  click('Hide details');
  expect(screen.queryByText(/dynamic UIs/)).not.toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('New task'), { target: { value: 'Study' } });
  click('Add');
  click('Remove Study');
  expect(screen.queryByText('Study')).not.toBeInTheDocument();
  click('Increase Player 1');
  click('Increase Player 2');
  expect(screen.getByText('Total: 2')).toBeInTheDocument();
});

test('challenge: quantity stays at 0 or more and total updates', () => {
  render(<ShoppingCart />);
  click('Decrease 커피');
  expect(screen.getByText('Total: ₩0')).toBeInTheDocument();
  click('Increase 커피');
  click('Increase 커피');
  click('Increase 물');
  expect(screen.getByText('Total: ₩10,000')).toBeInTheDocument();
});
