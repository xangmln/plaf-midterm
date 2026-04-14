import type { ArchiveItem } from '../types/content';

export const projectCohorts = ['1기'] as const;

export const projectItems: ArchiveItem[] = [
  {
    id: 'orbit-notes',
    kind: 'project',
    cohort: '1기',
    title: 'Orbit Notes',
    summary: 'AI Agent를 활용한 대학생 프로젝트 기록 보드',
    thumbnail: '/assets/planet-logo.svg',
    members: ['PLAF 1기'],
    description: 'PLAF 1기 팀 프로젝트를 정리하는 로컬 초기 데이터입니다.',
  },
];
