export default function ScorePanel({
  moves,
  timerLabel,
  bestLabel,
  difficulty,
  onDifficultyChange,
  onRestart,
  darkMode,
  onToggleDark,
  soundEnabled,
  onToggleSound,
}) {
  const statCard = 'rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-900/70';

  return (
    <section className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className={statCard}>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Moves</p>
          <p className="mt-1 text-xl font-bold text-slate-800 dark:text-slate-100">{moves}</p>
        </div>

        <div className={statCard}>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Timer</p>
          <p className="mt-1 text-xl font-bold text-slate-800 dark:text-slate-100">{timerLabel}</p>
        </div>

        <div className={statCard}>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Best Score</p>
          <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-200">{bestLabel}</p>
        </div>

        <label className={`${statCard} flex flex-col`}>
          <span className="text-xs uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Difficulty</span>
          <select
            value={difficulty}
            onChange={(event) => onDifficultyChange(event.target.value)}
            className="mt-1 rounded-lg border border-slate-300 bg-slate-100 px-2 py-2 text-sm font-semibold text-slate-800 outline-none transition focus:border-indigo-400 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="easy">Easy (8 cards)</option>
            <option value="medium">Medium (12 cards)</option>
            <option value="hard">Hard (16 cards)</option>
          </select>
        </label>

        <div className={`${statCard} flex items-center justify-between gap-2`}>
          <button
            type="button"
            onClick={onRestart}
            className="rounded-xl bg-indigo-600 px-3 py-2 text-sm font-bold text-white transition hover:bg-indigo-500 active:scale-[0.98]"
          >
            Restart
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onToggleDark}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {darkMode ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {soundEnabled ? 'Sound On' : 'Sound Off'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
