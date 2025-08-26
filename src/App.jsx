import { useState } from 'react';
import './App.css';

function App() {
  const simbolos = ["✖️", "⭕", "➕", "➖", "🔷"];
  const [slots, setSlots] = useState(["❓", "❓", "❓"]);
  const [message, setMessage] = useState("Tente a sorte!");
  const spin = () => {
    const newSlots = [
      simbolos[Math.floor(Math.random() * simbolos.length)],
      simbolos[Math.floor(Math.random() * simbolos.length)],
      simbolos[Math.floor(Math.random() * simbolos.length)],
    ];
    setSlots(newSlots);
    if (newSlots[0] === newSlots[1] && newSlots[1] === newSlots[2]) {
      setMessage("Ganhou!")
    } else {
      setMessage("Perdeu, mané!")
    }
  }
      return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>🎰 Caça-Níquel</h1>
      <div style={{ fontSize: "80px" }}>
        {slots[0]} {slots[1]} {slots[2]}
      </div>
      <button
        onClick={spin}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "20px",
          cursor: "pointer",
        }}
      >
        Girar
      </button>
      <p style={{ fontSize: "24px", marginTop: "20px" }}>{message}</p>
    </div>
  );
}
export default App;
