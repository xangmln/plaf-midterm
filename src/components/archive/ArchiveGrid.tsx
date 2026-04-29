import type { ArchiveItem } from '../../types/content';

type ArchiveGridProps = {
  items: ArchiveItem[];
  activeCohort: string;
  currentPage: number;
  totalPages: number;
  onSelect: (item: ArchiveItem) => void;
  onChangeCohort: (cohort: string) => void;
  onChangePage: (page: number) => void;
  cohorts: readonly string[];
};

export default function ArchiveGrid({
  items,
  activeCohort,
  currentPage,
  totalPages,
  onSelect,
  onChangeCohort,
  onChangePage,
  cohorts,
}: ArchiveGridProps) {
  return (
    <div className="archive-grid-wrap">
      <div className="archive-toolbar">
        <div className="archive-filter" aria-label="Project cohort filter">
          {cohorts.map((cohort) => (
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
          ))}
        </div>
      </div>
      <div className="archive-grid">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className="archive-tile"
            onClick={() => onSelect(item)}
            aria-label={item.title}
          >
            <img src={item.thumbnail} alt="" className="archive-tile__image" />
            <div className="archive-tile__copy">
              <h3 className="archive-tile__title">{item.title}</h3>
              <p className="archive-tile__summary">{item.summary}</p>
            </div>
          </button>
        ))}
      </div>
      {totalPages > 1 ? (
        <nav className="archive-pagination" aria-label="Project pagination">
          {Array.from({ length: totalPages }, (_, index) => {
            const page = index + 1;
            return (
              <button
                key={page}
                type="button"
                className={`archive-pagination__button ${
                  currentPage === page ? 'is-active' : ''
                }`.trim()}
                aria-label={`페이지 ${page}`}
                aria-current={currentPage === page ? 'page' : undefined}
                onClick={() => onChangePage(page)}
              >
                {String(page).padStart(2, '0')}
              </button>
            );
          })}
        </nav>
      ) : null}
    </div>
  );
}
