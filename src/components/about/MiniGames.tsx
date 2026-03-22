import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

/* ─── Memory Card Game ─────────────────────────────── */

const CARD_PAIRS = ['🐍', '☁️', '🔥', '⚡', '🧊', '🎯'];

interface MemoryCard {
  id: number;
  emoji: string;
  flipped: boolean;
  matched: boolean;
}

export const MemoryGame = () => {
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  const [started, setStarted] = useState(false);

  const initGame = useCallback(() => {
    const shuffled = [...CARD_PAIRS, ...CARD_PAIRS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));
    setCards(shuffled);
    setFlippedIds([]);
    setMoves(0);
    setGameWon(false);
    setStarted(true);
  }, []);

  useEffect(() => {
    if (flippedIds.length === 2) {
      const [a, b] = flippedIds;
      if (cards[a].emoji === cards[b].emoji) {
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === a || c.id === b ? { ...c, matched: true } : c
          ));
          setFlippedIds([]);
        }, 400);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === a || c.id === b ? { ...c, flipped: false } : c
          ));
          setFlippedIds([]);
        }, 800);
      }
      setMoves(m => m + 1);
    }
  }, [flippedIds, cards]);

  useEffect(() => {
    if (started && cards.length > 0 && cards.every(c => c.matched)) {
      setGameWon(true);
    }
  }, [cards, started]);

  const handleClick = (id: number) => {
    if (flippedIds.length >= 2 || cards[id].flipped || cards[id].matched) return;
    setCards(prev => prev.map(c => c.id === id ? { ...c, flipped: true } : c));
    setFlippedIds(prev => [...prev, id]);
  };

  return (
    <div className="p-5 rounded-xl border border-border bg-card/50 text-center">
      <h3 className="font-display text-sm text-foreground mb-1">🧠 Memory Match</h3>
      <p className="text-xs text-muted-foreground/60 mb-4">Find all pairs. Fewer moves = bigger brain.</p>

      {!started ? (
        <button onClick={initGame} className="px-5 py-2.5 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
          Start Game
        </button>
      ) : gameWon ? (
        <div className="space-y-3">
          <p className="font-display text-3xl text-primary">{moves}</p>
          <p className="text-sm text-muted-foreground">
            moves to clear {moves <= 8 ? '🧠 Impressive.' : moves <= 12 ? '👏 Not bad.' : '💪 You got there.'}
          </p>
          <button onClick={initGame} className="px-4 py-2 text-sm bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors">
            Play Again
          </button>
        </div>
      ) : (
        <div>
          <p className="text-xs text-muted-foreground mb-3">Moves: {moves}</p>
          <div className="grid grid-cols-4 gap-2 max-w-[220px] mx-auto">
            {cards.map((card) => (
              <button
                key={card.id}
                onClick={() => handleClick(card.id)}
                className={`w-12 h-12 rounded-lg border text-lg flex items-center justify-center transition-all duration-200 ${
                  card.flipped || card.matched
                    ? 'bg-primary/10 border-primary/30'
                    : 'bg-muted/50 border-border hover:border-primary/20 hover:bg-muted'
                } ${card.matched ? 'opacity-50' : ''}`}
              >
                {card.flipped || card.matched ? card.emoji : '?'}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ─── Reaction Time Game ──────────────────────────── */

type ReactionState = 'idle' | 'waiting' | 'ready' | 'result' | 'too-early';

export const ReactionGame = () => {
  const [state, setState] = useState<ReactionState>('idle');
  const [startTime, setStartTime] = useState(0);
  const [reactionTime, setReactionTime] = useState(0);
  const [bestTime, setBestTime] = useState(0);

  const start = () => {
    setState('waiting');
    const delay = 1500 + Math.random() * 3500;
    const timeout = setTimeout(() => {
      setState('ready');
      setStartTime(Date.now());
    }, delay);
    // Store timeout id on window for cleanup
    (window as any).__reactionTimeout = timeout;
  };

  const handleClick = () => {
    if (state === 'idle') {
      start();
    } else if (state === 'waiting') {
      clearTimeout((window as any).__reactionTimeout);
      setState('too-early');
    } else if (state === 'ready') {
      const time = Date.now() - startTime;
      setReactionTime(time);
      if (bestTime === 0 || time < bestTime) setBestTime(time);
      setState('result');
    } else if (state === 'result' || state === 'too-early') {
      start();
    }
  };

  const getMessage = (ms: number) => {
    if (ms < 200) return 'Superhuman. Or suspicious. 🤨';
    if (ms < 250) return 'Lightning reflexes. Pipeline alerts fear you.';
    if (ms < 350) return 'Solid. You\'d catch a prod failure in time.';
    if (ms < 500) return 'Not bad. Room for improvement though.';
    return 'Maybe stick to batch processing. 😅';
  };

  return (
    <div className="p-5 rounded-xl border border-border bg-card/50 text-center">
      <h3 className="font-display text-sm text-foreground mb-1">⚡ Reaction Time</h3>
      <p className="text-xs text-muted-foreground/60 mb-4">How fast can you react to a prod alert?</p>

      <button
        onClick={handleClick}
        className={`w-full py-8 rounded-xl text-sm font-medium transition-all ${
          state === 'idle'
            ? 'bg-primary text-primary-foreground hover:bg-primary/90'
            : state === 'waiting'
            ? 'bg-destructive/10 text-destructive border border-destructive/20'
            : state === 'ready'
            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse'
            : state === 'too-early'
            ? 'bg-destructive/10 text-destructive border border-destructive/20'
            : 'bg-primary/10 text-primary border border-primary/20'
        }`}
      >
        {state === 'idle' && 'Click to Start'}
        {state === 'waiting' && 'Wait for green...'}
        {state === 'ready' && 'CLICK NOW!'}
        {state === 'too-early' && 'Too early! Click to retry.'}
        {state === 'result' && (
          <div className="space-y-1">
            <p className="font-display text-3xl">{reactionTime}ms</p>
            <p className="text-xs opacity-70">{getMessage(reactionTime)}</p>
            {bestTime > 0 && <p className="text-[10px] opacity-50">Best: {bestTime}ms</p>}
            <p className="text-[10px] opacity-40 mt-2">Click to play again</p>
          </div>
        )}
      </button>
    </div>
  );
};
