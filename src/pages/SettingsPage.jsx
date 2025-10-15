import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SettingsPage() {
  const [difficulty, setDifficulty] = useState("easy");
  const [speed, setSpeed] = useState("normal");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const settings = { difficulty, speed };
    localStorage.setItem("gameSettings", JSON.stringify(settings));
    const userId = Math.floor(Math.random() * 10000);
    navigate(`/game/${userId}`);
  };

  return (
    <div className="page settings">
      <h1>⚙️ Settings</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Difficulty:
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="easy">Easy (6 emojis)</option>
            <option value="medium">Medium (8 emojis)</option>
            <option value="hard">Hard (10 emojis)</option>
          </select>
        </label>

        <label>
          Flip speed:
          <select value={speed} onChange={(e) => setSpeed(e.target.value)}>
            <option value="fast">Fast</option>
            <option value="normal">Normal</option>
            <option value="slow">Slow</option>
          </select>
        </label>

        <button type="submit">▶️ START</button>
      </form>
    </div>
  );
}
