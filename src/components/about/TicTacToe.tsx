import { useState } from 'react';
import { motion } from 'framer-motion';

type Player = 'X' | 'O' | null;

const winLines = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
];

const getWinner = (board: Player[]): Player => {
  for (const [a,b,c] of winLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
};

const getBestMove = (board: Player[]): number => {
  // Simple AI: win > block > center > corner > random
  const empty = board.map((v,i) => v === null ? i : -1).filter(i => i !== -1);
  
  // Try to win
  for (const i of empty) {
    const test = [...board]; test[i] = 'O';
    if (getWinner(test) === 'O') return i;
  }
  // Block player
  for (const i of empty) {
    const test = [...board]; test[i] = 'X';
    if (getWinner(test) === 'X') return i;
  }
  // Center
  if (board[4] === null) return 4;
  // Corners
  const corners = [0,2,6,8].filter(i => board[i] === null);
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
  // Any
  return empty[Math.floor(Math.random() * empty.length)];
};

const winMessages = [
  'You beat an AI. Sort of. Don\'t let it go to your head.',
  'Nice. Now try doing that with production systems.',
  'Winner winner, biryani dinner.',
];

const loseMessages = [
  'The machine wins. As usual.',
  'Don\'t worry. I also lose to my own pipelines sometimes.',
  'You just lost to a tic-tac-toe bot on a portfolio site. Peak 2026.',
];

const drawMessages = [
  'A draw. The only winning move is not to play. (Just kidding, play again.)',
  'Perfectly balanced, as all distributed systems should be.',
];

export const TicTacToe = () => {
  const [board, setBoard] = useState<Player[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [result, setResult] = useState('');

  const reset = () => {
    setBoard(Array(9).fill(null));
    setIsPlayerTurn(true);
    setGameOver(false);
    setResult('');
  };

  const handleClick = (i: number) => {
    if (board[i] || !isPlayerTurn || gameOver) return;
    
    const next = [...board];
    next[i] = 'X';
    
    const w = getWinner(next);
    if (w) {
      setBoard(next);
      setResult(winMessages[Math.floor(Math.random() * winMessages.length)]);
      setGameOver(true);
      return;
    }
    
    if (next.every(v => v !== null)) {
      setBoard(next);
      setResult(drawMessages[Math.floor(Math.random() * drawMessages.length)]);
      setGameOver(true);
      return;
    }

    // AI move
    const aiMove = getBestMove(next);
    next[aiMove] = 'O';
    setBoard(next);

    const w2 = getWinner(next);
    if (w2) {
      setResult(loseMessages[Math.floor(Math.random() * loseMessages.length)]);
      setGameOver(true);
      return;
    }
    if (next.every(v => v !== null)) {
      setResult(drawMessages[Math.floor(Math.random() * drawMessages.length)]);
      setGameOver(true);
    }
  };

  return (
    <div className="p-6 rounded-xl border border-border bg-card/50 text-center max-w-sm mx-auto">
      <h3 className="font-display text-sm text-foreground mb-1">❌⭕ Beat Me (You Probably Won't)</h3>
      <p className="text-xs text-muted-foreground/60 mb-4">You're X. I'm O. Good luck.</p>

      <div className="grid grid-cols-3 gap-2 max-w-[200px] mx-auto mb-4">
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`w-14 h-14 rounded-lg border text-xl font-display font-bold transition-all
              ${cell ? 'border-border' : 'border-border/50 hover:border-primary/40 hover:bg-primary/5'}
              ${cell === 'X' ? 'text-primary' : cell === 'O' ? 'text-muted-foreground' : ''}`}
          >
            {cell}
          </button>
        ))}
      </div>

      {gameOver ? (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">{result}</p>
          <button onClick={reset} className="px-4 py-2 text-sm bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
            Rematch
          </button>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground/50">Your move.</p>
      )}
    </div>
  );
};
