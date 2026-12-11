import { useState } from 'react';
import ShoppingCart from './components/ShoppingCart';
import Exercises from './week12/Exercises';
import ChallengeCart from './week12/ShoppingCart';
import './App.css';

const TABS = { shop: 'Campus Shop', exercises: 'Week 12 Exercises', challenge: 'Shopping Cart Counter' };

function App() {
  const [view, setView] = useState('shop');

  return (
    <main className="app">
      <nav className="tabs" aria-label="Week 12 work">
        <button type="button" aria-pressed={view === 'shop'} onClick={() => setView('shop')}>Homework</button>
        <button type="button" aria-pressed={view === 'exercises'} onClick={() => setView('exercises')}>Exercises</button>
        <button type="button" aria-pressed={view === 'challenge'} onClick={() => setView('challenge')}>Challenge</button>
      </nav>
      <h1>{TABS[view]}</h1>
      {/* All stay mounted, so switching tabs keeps their state. */}
      <div hidden={view !== 'shop'}><ShoppingCart /></div>
      <div hidden={view !== 'exercises'}><Exercises /></div>
      <div hidden={view !== 'challenge'}><ChallengeCart /></div>
    </main>
  );
}

export default App;
