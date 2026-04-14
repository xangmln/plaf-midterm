export type ArchiveKind = 'project' | 'report';

export type ArchiveItem = {
  id: string;
  kind: ArchiveKind;
  cohort: string;
  title: string;
  summary: string;
  thumbnail: string;
  members: string[];
  description: string;
};
