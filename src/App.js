import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

const maze = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 1, 0, 0, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

function App() {
  const [playerPos, setPlayerPos] = useState({ r: 1, c: 1 });
  const [won, setWon] = useState(false);
  const goal = { r: 7, c: 8 };

  const resetGame = () => {
    setPlayerPos({ r: 1, c: 1 });
    setWon(false);
  };

  const handleKeyDown = useCallback((e) => {
    if (won) return;

    const move = { r: 0, c: 0 };
    if (e.key === 'ArrowUp') move.r = -1;
    else if (e.key === 'ArrowDown') move.r = 1;
    else if (e.key === 'ArrowLeft') move.c = -1;
    else if (e.key === 'ArrowRight') move.c = 1;
    else return;

    e.preventDefault();

    setPlayerPos((prev) => {
      const newRow = prev.r + move.r;
      const newCol = prev.c + move.c;

      // Check if the move is valid (within bounds and not a wall)
      if (
        newRow >= 0 && newRow < maze.length &&
        newCol >= 0 && newCol < maze[0].length &&
        maze[newRow][newCol] === 0
      ) {
        if (newRow === goal.r && newCol === goal.c) {
          setWon(true);
        }
        return { r: newRow, c: newCol };
      }
      return prev; // Stay put if move is invalid
    });
  }, [won]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="app">
      <div className="game-header">
        <h1>Bunny Maze</h1>
        <p>Use arrow keys to reach the carrot!</p>
      </div>

      <div className="maze-container">
        <div className="maze">
          {maze.map((row, r) =>
            row.map((cell, c) => {
              const isPlayer = playerPos.r === r && playerPos.c === c;
              const isGoal = goal.r === r && goal.c === c;
              
              return (
                <div
                  key={`${r}-${c}`}
                  className={`cell ${cell === 1 ? 'wall' : 'path'}`}
                >
                  {isPlayer && <span className="entity bunny">🐰</span>}
                  {isGoal && !isPlayer && <span className="entity carrot">🥕</span>}
                </div>
              );
            })
          )}
        </div>
      </div>

      {won && (
        <div className="win-modal">
          <div className="win-content">
            <h2>You Won! 🎉</h2>
            <button onClick={resetGame}>Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;