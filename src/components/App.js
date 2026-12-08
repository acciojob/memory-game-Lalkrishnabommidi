
import React, { useState, useEffect } from "react";
import "./../styles/App.css";

const App = () => {
  const [level, setLevel] = useState("");
  const [cells, setCells] = useState([]);
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);

  const levels = {
    easy: 4,
    normal: 8,
    hard: 16
  };

  const startGame = (selectedLevel) => {
    const pairs = levels[selectedLevel];

    const numbers = [];

    for (let i = 1; i <= pairs; i++) {
      numbers.push(i, i);
    }

    // Shuffle numbers
    for (let i = numbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }

    setLevel(selectedLevel);
    setCells(numbers);
    setSelected([]);
    setMatched([]);
    setAttempts(0);
    setLocked(false);
  };

  const handleClick = (index) => {
    if (
      locked ||
      selected.includes(index) ||
      matched.includes(index)
    ) {
      return;
    }

    const newSelected = [...selected, index];

    setSelected(newSelected);

    if (newSelected.length === 2) {
      setAttempts(prev => prev + 1);
      setLocked(true);

      const first = newSelected[0];
      const second = newSelected[1];

      if (cells[first] === cells[second]) {
        setMatched(prev => [...prev, first, second]);
        setSelected([]);
        setLocked(false);
      } else {
        setTimeout(() => {
          setSelected([]);
          setLocked(false);
        }, 1000);
      }
    }
  };

  const isGameOver =
    cells.length > 0 && matched.length === cells.length;

  const restartGame = () => {
    if (level) {
      startGame(level);
    }
  };

  return (
    <div className="App">
      <h1>Memory Matching Game</h1>

      {!level && (
        <div className="levels_container">
          <h2>Select Difficulty</h2>

          <button id="easy" onClick={() => startGame("easy")}>
            Easy
          </button>

          <button id="normal" onClick={() => startGame("normal")}>
            Normal
          </button>

          <button id="hard" onClick={() => startGame("hard")}>
            Hard
          </button>
        </div>
      )}

      {level && (
        <div className="game_container">
          <div className="game_info">
            <h2>
              {level.charAt(0).toUpperCase() + level.slice(1)} Mode
            </h2>

            <h3>Attempts: {attempts}</h3>
            <h3>
              Pairs Found: {matched.length / 2} / {levels[level]}
            </h3>
          </div>

          <div className={`cells_container ${level}`}>
            {cells.map((number, index) => {
              const isVisible =
                selected.includes(index) ||
                matched.includes(index);

              return (
                <div
                  key={index}
                  className={`cell ${
                    isVisible ? "revealed" : ""
                  } ${matched.includes(index) ? "matched" : ""}`}
                  onClick={() => handleClick(index)}
                >
                  {isVisible ? number : "?"}
                </div>
              );
            })}
          </div>

          {isGameOver && (
            <div className="success">
              <h2>Congratulations!</h2>
              <p>You matched all pairs!</p>
              <h3>Total Attempts: {attempts}</h3>

              <button onClick={restartGame}>
                Play Again
              </button>

              <button onClick={() => setLevel("")}>
                Change Level
              </button>
            </div>
          )}

          {!isGameOver && (
            <button className="restart" onClick={restartGame}>
              Restart Game
            </button>
          )}

          <button
            className="change_level"
            onClick={() => setLevel("")}
          >
            Change Difficulty
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
