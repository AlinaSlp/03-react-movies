import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <button onClick={() => setCount(count => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/components/App/App.tsx</code> and save to test HMR
        </p>
        <p>Vite + React + TypeScript</p>
      </header>
    </div>
  );
}

export default App;
