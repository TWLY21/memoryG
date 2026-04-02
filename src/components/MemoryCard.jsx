export default function MemoryCard({ card, disabled, onClick }) {
  const revealed = card.isFlipped || card.isMatched;

  return (
    <button
      type="button"
      onClick={() => onClick(card)}
      disabled={disabled || revealed}
      className="card-shell group relative aspect-square w-full rounded-2xl focus:outline-none"
      aria-label={revealed ? `Card ${card.symbol}` : 'Hidden card'}
    >
      <div className={`card-inner h-full w-full ${revealed ? 'is-flipped' : ''}`}>
        <div className="card-face card-back flex h-full w-full items-center justify-center rounded-2xl border border-slate-200/70 bg-gradient-to-br from-white via-slate-50 to-slate-100 text-2xl shadow-soft transition group-hover:scale-[1.02] dark:border-slate-700 dark:from-slate-800 dark:via-slate-800 dark:to-slate-900">
          <span className="text-indigo-500 dark:text-indigo-300">?</span>
        </div>

        <div className={`card-face card-front flex h-full w-full items-center justify-center rounded-2xl border text-3xl shadow-soft ${card.isMatched ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-500/60 dark:bg-emerald-500/10' : 'border-indigo-200 bg-indigo-50 dark:border-indigo-500/60 dark:bg-indigo-500/10'}`}>
          <span className={`${card.isMatched ? 'animate-popIn' : ''}`}>{card.symbol}</span>
        </div>
      </div>
    </button>
  );
}
