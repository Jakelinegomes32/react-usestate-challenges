import { useState } from "react";
import "./App.css";

function App() {
  // Exercício 1
  const [myState, setMyState] = useState(0);

  // Exercício 2
  const [name, setName] = useState("");
  const [displayName, setDisplayName] = useState("");

  // Exercício 3
  const [newCounter, setNewCounter] = useState(0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Activity with useState</h1>

      {/* Exercício 1 */}
      <section style={{ marginBottom: "20px" }}>
        <h2>💜 Decrease value</h2>
        <p>Current value: {myState}</p>
        <button onClick={() => setMyState(myState - 1)}>
          To decrease (-1)
        </button>
      </section>

      {/* Exercício 2 */}
      <section style={{ marginBottom: "20px" }}>
        <h2>💜 Change name</h2>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={() => setDisplayName(name)}>
          Show Name
        </button>
        <p>Name shown: {displayName}</p>
      </section>

      {/* Exercício 3 */}
      <section>
        <h2>💜 Counter up to 10</h2>
        <p>Counter: {newCounter}</p>
        <button
          onClick={() => newCounter < 10 && setNewCounter(newCounter + 1)}
        >
          Increase (+1)
        </button>
      </section>
    </div>
  );
}

export default App;