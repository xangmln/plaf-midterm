import { useMemo, useState } from 'react';
import SectionShell from '../components/common/SectionShell';
import ArchiveGrid from '../components/archive/ArchiveGrid';
import ArchiveModal from '../components/archive/ArchiveModal';
import { projectCohorts, projectItems } from '../content/projects';
import type { ArchiveItem } from '../types/content';
import '../styles/archive.css';

export default function ProjectsPage() {
  const [activeCohort, setActiveCohort] = useState<string>(projectCohorts[0]);
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null);

  const title = useMemo(
    () => `PLAF ${activeCohort} 프로젝트 아카이브`,
    [activeCohort],
  );

  return (
    <SectionShell
      eyebrow="Projects"
      title={title}
      description="기수별 프로젝트를 이미지 중심 아카이브로 정리합니다."
    >
      <ArchiveGrid
        items={projectItems}
        activeCohort={activeCohort}
        onSelect={setSelectedItem}
        onChangeCohort={setActiveCohort}
        cohorts={projectCohorts}
      />
      <ArchiveModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </SectionShell>
  );
}
