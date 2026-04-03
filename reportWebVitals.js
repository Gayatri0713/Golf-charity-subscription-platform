import React, { useState } from "react";

export default function Dashboard() {
  const [score, setScore] = useState("");
  const [scores, setScores] = useState([]);

  const addScore = () => {
    if (!score) return;

    let newScores = [score, ...scores];

    if (newScores.length > 5) {
      newScores.pop();
    }

    setScores(newScores);
    setScore("");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Dashboard</h2>

      <input
        placeholder="Enter Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />
      <button onClick={addScore}>Add Score</button>

      <h3>Last 5 Scores:</h3>
      <ul>
        {scores.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}