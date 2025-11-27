import React from 'react';
import Board from './Board';
import { calculateWinner } from './utils';

export default function Game(){
  const [squares, setSquares] = React.useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = React.useState(true);
  const [score, setScore] = React.useState({ X: 0, O: 0 });

  // handle click on square
  function handleClick(i){
    if (squares[i] || calculateWinner(squares)) return;
    const next = squares.slice();
    next[i] = xIsNext ? 'X' : 'O';
    setSquares(next);
    setXIsNext(!xIsNext);

    const winner = calculateWinner(next);
    if (winner){
      setScore(prev => ({ ...prev, [winner]: prev[winner] + 1 }));
      // restart after short delay
      setTimeout(() => {
        setSquares(Array(9).fill(null));
        setXIsNext(true);
      }, 800);
    }
  }

  function resetScore(){
    setScore({ X:0, O:0 });
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  function restartBoard(){
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  const winner = calculateWinner(squares);
  const status = winner ? `Vencedor: ${winner}` : `Próximo: ${xIsNext ? 'X' : 'O'}`;

  return (
    <>
      <div className="scoreboard">
        <div>Placar X: {score.X}</div>
        <div>Placar O: {score.O}</div>
      </div>

      <div className="status">{status}</div>

      <Board squares={squares} onClick={handleClick} />

      <div className="controls">
        <button className="btn" onClick={restartBoard}>Reiniciar</button>
        <button className="btn secondary" onClick={resetScore}>Zerar Placar</button>
      </div>
    </>
  );
}
