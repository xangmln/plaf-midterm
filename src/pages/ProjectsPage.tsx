import { useMemo, useState } from 'react';
import SectionShell from '../components/common/SectionShell';
import ArchiveGrid from '../components/archive/ArchiveGrid';
import ArchiveModal from '../components/archive/ArchiveModal';
import { projectCohorts, projectItems } from '../content/projects';
import type { ArchiveItem } from '../types/content';
import '../styles/archive.css';

const PROJECTS_PER_PAGE = 12;

export default function ProjectsPage() {
  const [activeCohort, setActiveCohort] = useState<string>(projectCohorts[0]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null);

  const filteredItems = useMemo(
    () => projectItems.filter((item) => item.cohort === activeCohort),
    [activeCohort],
  );

  const totalPages = Math.ceil(filteredItems.length / PROJECTS_PER_PAGE);
  const visibleItems = useMemo(() => {
    const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
    return filteredItems.slice(startIndex, startIndex + PROJECTS_PER_PAGE);
  }, [currentPage, filteredItems]);

  const handleCohortChange = (cohort: string) => {
    setActiveCohort(cohort);
    setCurrentPage(1);
    setSelectedItem(null);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setSelectedItem(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <SectionShell
      className="section-shell--projects"
      eyebrow="Projects"
      title="PLAF 프로젝트 리스트"
    >
      <ArchiveGrid
        items={visibleItems}
        activeCohort={activeCohort}
        currentPage={currentPage}
        totalPages={totalPages}
        onSelect={setSelectedItem}
        onChangeCohort={handleCohortChange}
        onChangePage={handlePageChange}
        cohorts={projectCohorts}
      />
      <ArchiveModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </SectionShell>
  );
}
