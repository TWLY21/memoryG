export default function WinModal({ isOpen, moves, timeLabel, difficulty, onPlayAgain, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-slate-950/55 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-indigo-500">Level cleared</p>
        <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">You matched every card!</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Amazing memory run on {difficulty} mode.</p>

        <div className="mt-5 grid gap-2 rounded-2xl bg-slate-100 p-4 text-sm dark:bg-slate-800/70">
          <p className="flex justify-between"><span>Final moves</span><strong>{moves}</strong></p>
          <p className="flex justify-between"><span>Final time</span><strong>{timeLabel}</strong></p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onPlayAgain}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98]"
          >
            Play Again
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Keep Viewing
          </button>
        </div>
      </div>
    </div>
  );
}
