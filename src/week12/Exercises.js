// Week 12, Monday class: practice exercises
import { useState } from 'react';

function ToggleDetail() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <button type="button" onClick={() => setIsVisible((prev) => !prev)}>
        {isVisible ? 'Hide details' : 'Show details'}
      </button>
      {isVisible && <p>React state enables dynamic UIs without page reloads.</p>}
    </div>
  );
}

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  function addTask() {
    if (!input.trim()) return;
    setTasks((prev) => [...prev, { id: Date.now(), text: input.trim() }]);
    setInput('');
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div>
      <input aria-label="New task" value={input} onChange={(e) => setInput(e.target.value)} placeholder="New task" />
      <button type="button" onClick={addTask}>Add</button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.text}{' '}
            <button type="button" aria-label={`Remove ${task.text}`} onClick={() => removeTask(task.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlayerScore({ name, score, onIncrement, onDecrement }) {
  return (
    <div>
      <h3>{name}: {score}</h3>
      <button type="button" aria-label={`Decrease ${name}`} onClick={onDecrement}>−</button>
      <button type="button" aria-label={`Increase ${name}`} onClick={onIncrement}>+</button>
    </div>
  );
}

// The scores live in the parent so it can add them up.
function ScoreBoard() {
  const [p1, setP1] = useState(0);
  const [p2, setP2] = useState(0);

  return (
    <div>
      <PlayerScore name="Player 1" score={p1} onIncrement={() => setP1((p) => p + 1)} onDecrement={() => setP1((p) => p - 1)} />
      <PlayerScore name="Player 2" score={p2} onIncrement={() => setP2((p) => p + 1)} onDecrement={() => setP2((p) => p - 1)} />
      <h2>Total: {p1 + p2}</h2>
    </div>
  );
}

function Exercises() {
  return (
    <>
      <section><h2>1. Show and hide</h2><ToggleDetail /></section>
      <section><h2>2. Task list</h2><TaskList /></section>
      <section><h2>3. Score board</h2><ScoreBoard /></section>
    </>
  );
}

export default Exercises;
