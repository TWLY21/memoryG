import MemoryCard from './MemoryCard';

const GRID_CLASSES = {
  easy: 'grid-cols-4',
  medium: 'grid-cols-4',
  hard: 'grid-cols-4',
};

export default function GameBoard({ cards, difficulty, isBoardLocked, onCardClick }) {
  return (
    <section className="rounded-3xl border border-slate-200/70 bg-white/80 p-3 shadow-soft backdrop-blur dark:border-slate-700 dark:bg-slate-900/70 sm:p-5">
      <div className={`grid ${GRID_CLASSES[difficulty]} gap-3 sm:gap-4`}>
        {cards.map((card) => (
          <MemoryCard key={card.id} card={card} onClick={onCardClick} disabled={isBoardLocked} />
        ))}
      </div>
    </section>
  );
}
