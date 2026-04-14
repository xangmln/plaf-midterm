import type { ArchiveItem } from '../../types/content';

type ArchiveGridProps = {
  items: ArchiveItem[];
  activeCohort: string;
  onSelect: (item: ArchiveItem) => void;
  onChangeCohort: (cohort: string) => void;
  cohorts: readonly string[];
};

export default function ArchiveGrid({
  items,
  activeCohort,
  onSelect,
  onChangeCohort,
  cohorts,
}: ArchiveGridProps) {
  const visibleItems = items.filter((item) => item.cohort === activeCohort);
  const hasSingleCohort = cohorts.length === 1;
  const gridClassName = `archive-grid${visibleItems.length === 1 ? ' archive-grid--single' : ''}`;

  return (
    <div className="archive-grid-wrap">
      <div className="archive-filter" aria-label="Project cohort filter">
        {hasSingleCohort ? (
          <p className="archive-filter__single">{activeCohort}</p>
        ) : (
          cohorts.map((cohort) => (
            <button
              key={cohort}
              type="button"
              className={`archive-filter__button ${
                activeCohort === cohort ? 'is-active' : ''
              }`.trim()}
              onClick={() => onChangeCohort(cohort)}
            >
              {cohort}
            </button>
          ))
        )}
      </div>
      <div className={gridClassName}>
        {visibleItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className="archive-tile"
            onClick={() => onSelect(item)}
            aria-label={item.title}
          >
            <img src={item.thumbnail} alt="" className="archive-tile__image" />
            <h3 className="archive-tile__title">{item.title}</h3>
            <p className="archive-tile__summary">{item.summary}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
