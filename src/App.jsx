import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import GameBoard from './components/GameBoard';
import ScorePanel from './components/ScorePanel';
import WinModal from './components/WinModal';
import { CARD_SYMBOLS, DIFFICULTY_OPTIONS } from './data/cardData';

const BEST_SCORE_KEY = 'memory-match-best-scores-v1';
const THEME_KEY = 'memory-match-theme-v1';
const SOUND_KEY = 'memory-match-sound-v1';

function shuffleArray(input) {
  const arr = [...input];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createDeck(difficulty) {
  const pairCount = DIFFICULTY_OPTIONS[difficulty].pairs;
  const selected = shuffleArray(CARD_SYMBOLS).slice(0, pairCount);

  const pairs = selected.flatMap((symbol, pairId) => [
    {
      id: `${difficulty}-${pairId}-A`,
      pairId,
      symbol,
      isFlipped: false,
      isMatched: false,
    },
    {
      id: `${difficulty}-${pairId}-B`,
      pairId,
      symbol,
      isFlipped: false,
      isMatched: false,
    },
  ]);

  return shuffleArray(pairs).map((card, index) => ({
    ...card,
    id: `${card.id}-${index}`,
  }));
}

function formatTime(totalSeconds) {
  const safe = Math.max(0, Number(totalSeconds) || 0);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function readJsonStorage(key, fallback) {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function readThemePreference() {
  const saved = window.localStorage.getItem(THEME_KEY);
  if (saved === 'dark') return true;
  if (saved === 'light') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function readSoundPreference() {
  const saved = window.localStorage.getItem(SOUND_KEY);
  if (!saved) return true;
  return saved === 'on';
}

export default function App() {
  const [difficulty, setDifficulty] = useState('easy');
  const [cards, setCards] = useState(() => createDeck('easy'));
  const [firstChoice, setFirstChoice] = useState(null);
  const [secondChoice, setSecondChoice] = useState(null);
  const [moves, setMoves] = useState(0);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [showWinModal, setShowWinModal] = useState(false);
  const [isBoardLocked, setIsBoardLocked] = useState(false);
  const [bestScores, setBestScores] = useState(() => readJsonStorage(BEST_SCORE_KEY, {}));
  const [darkMode, setDarkMode] = useState(() => readThemePreference());
  const [soundEnabled, setSoundEnabled] = useState(() => readSoundPreference());

  const audioCtxRef = useRef(null);

  const playSound = useCallback(
    (type) => {
      if (!soundEnabled) return;

      try {
        const AudioContextRef = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextRef) return;

        const ctx = audioCtxRef.current || new AudioContextRef();
        audioCtxRef.current = ctx;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        const patterns = {
          flip: [520],
          match: [660, 820],
          mismatch: [210],
          win: [700, 880, 1040],
        };

        const frequencies = patterns[type] || patterns.flip;
        frequencies.forEach((freq, idx) => {
          const oscillator = ctx.createOscillator();
          const gain = ctx.createGain();
          const start = ctx.currentTime + idx * 0.08;
          const duration = type === 'win' ? 0.12 : 0.08;

          oscillator.type = type === 'mismatch' ? 'triangle' : 'sine';
          oscillator.frequency.value = freq;
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(0.2, start + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

          oscillator.connect(gain);
          gain.connect(ctx.destination);
          oscillator.start(start);
          oscillator.stop(start + duration);
        });
      } catch {
        // Sound is optional; ignore playback failures.
      }
    },
    [soundEnabled]
  );

  const initializeGame = useCallback((level = difficulty) => {
    setCards(createDeck(level));
    setFirstChoice(null);
    setSecondChoice(null);
    setMoves(0);
    setMatchedPairs(0);
    setElapsedSeconds(0);
    setGameStarted(false);
    setGameWon(false);
    setShowWinModal(false);
    setIsBoardLocked(false);
  }, [difficulty]);

  useEffect(() => {
    window.localStorage.setItem(BEST_SCORE_KEY, JSON.stringify(bestScores));
  }, [bestScores]);

  useEffect(() => {
    const mode = darkMode ? 'dark' : 'light';
    window.localStorage.setItem(THEME_KEY, mode);
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    window.localStorage.setItem(SOUND_KEY, soundEnabled ? 'on' : 'off');
  }, [soundEnabled]);

  useEffect(() => {
    if (!gameStarted || gameWon) return undefined;
    const interval = window.setInterval(() => {
      setElapsedSeconds((seconds) => seconds + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [gameStarted, gameWon]);

  useEffect(() => {
    if (!firstChoice || !secondChoice) return undefined;

    if (firstChoice.pairId === secondChoice.pairId) {
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.pairId === firstChoice.pairId ? { ...card, isMatched: true } : card
        )
      );
      setMatchedPairs((pairs) => pairs + 1);
      setFirstChoice(null);
      setSecondChoice(null);
      playSound('match');
      return undefined;
    }

    setIsBoardLocked(true);
    playSound('mismatch');

    const timeout = window.setTimeout(() => {
      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === firstChoice.id || card.id === secondChoice.id
            ? { ...card, isFlipped: false }
            : card
        )
      );
      setFirstChoice(null);
      setSecondChoice(null);
      setIsBoardLocked(false);
    }, 850);

    return () => window.clearTimeout(timeout);
  }, [firstChoice, secondChoice, playSound]);

  const totalPairs = DIFFICULTY_OPTIONS[difficulty].pairs;

  useEffect(() => {
    if (gameWon || matchedPairs !== totalPairs) return;

    setGameWon(true);
    setShowWinModal(true);
    playSound('win');

    setBestScores((prev) => {
      const currentScore = { moves, time: elapsedSeconds };
      const previousBest = prev[difficulty];
      const isBetter =
        !previousBest ||
        currentScore.moves < previousBest.moves ||
        (currentScore.moves === previousBest.moves && currentScore.time < previousBest.time);

      if (!isBetter) return prev;
      return { ...prev, [difficulty]: currentScore };
    });
  }, [matchedPairs, totalPairs, gameWon, moves, elapsedSeconds, difficulty, playSound]);

  const handleCardClick = (card) => {
    if (isBoardLocked || gameWon || card.isMatched || card.isFlipped) return;

    playSound('flip');

    if (!gameStarted) {
      setGameStarted(true);
    }

    setCards((prevCards) =>
      prevCards.map((entry) => (entry.id === card.id ? { ...entry, isFlipped: true } : entry))
    );

    if (!firstChoice) {
      setFirstChoice(card);
      return;
    }

    if (!secondChoice && card.id !== firstChoice.id) {
      setSecondChoice(card);
      setMoves((count) => count + 1);
    }
  };

  const handleDifficultyChange = (level) => {
    setDifficulty(level);
    initializeGame(level);
  };

  const handleRestart = () => {
    initializeGame(difficulty);
  };

  const bestLabel = useMemo(() => {
    const best = bestScores[difficulty];
    if (!best) return 'No record yet';
    return `${best.moves} moves • ${formatTime(best.time)}`;
  }, [bestScores, difficulty]);

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(99,102,241,0.18),transparent_44%),radial-gradient(circle_at_82%_12%,rgba(14,165,233,0.14),transparent_42%),radial-gradient(circle_at_50%_100%,rgba(147,51,234,0.14),transparent_55%)]" />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-5">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">Memory mini game</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-slate-100 sm:text-4xl">
            Memory Match Arena
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Flip two cards at a time, find all matching pairs, and beat your best score.
          </p>
        </header>

        <ScorePanel
          moves={moves}
          timerLabel={formatTime(elapsedSeconds)}
          bestLabel={bestLabel}
          difficulty={difficulty}
          onDifficultyChange={handleDifficultyChange}
          onRestart={handleRestart}
          darkMode={darkMode}
          onToggleDark={() => setDarkMode((value) => !value)}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((value) => !value)}
        />

        <GameBoard
          cards={cards}
          difficulty={difficulty}
          isBoardLocked={isBoardLocked}
          onCardClick={handleCardClick}
        />

        <p className="text-center text-sm text-slate-600 dark:text-slate-300">
          Tip: The timer starts on your first flip. Match all {totalPairs} pairs as quickly as you can.
        </p>
      </div>

      <WinModal
        isOpen={showWinModal}
        moves={moves}
        timeLabel={formatTime(elapsedSeconds)}
        difficulty={DIFFICULTY_OPTIONS[difficulty].label}
        onPlayAgain={handleRestart}
        onClose={() => setShowWinModal(false)}
      />
    </div>
  );
}
