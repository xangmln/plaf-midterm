import type { ArchiveItem } from '../types/content';

type Cohort = '1기' | '2기' | '3기';

type ProjectSeed = {
  title: string;
  summary: string;
};

export const projectCohorts = ['1기', '2기', '3기'] as const;

const cohortSeeds: Record<Cohort, readonly ProjectSeed[]> = {
  '1기': [
    { title: 'Orbit Notes', summary: 'AI Agent를 활용한 대학생 프로젝트 기록 보드' },
    { title: 'Campus Loop', summary: '동아리 운영과 태스크를 연결하는 협업 허브' },
    { title: 'Signal Room', summary: '스터디와 피드백 기록을 모으는 리허설 룸' },
    { title: 'Prompt Atlas', summary: '프롬프트 실험 결과를 지도처럼 축적하는 아카이브' },
    { title: 'Phase Kit', summary: '아이디어를 구현 단계별로 정리하는 프로젝트 킷' },
    { title: 'Echo Board', summary: '팀별 회고와 공유 문서를 묶는 운영 보드' },
    { title: 'Studio Flow', summary: '작업 흐름을 한 장에 정리하는 제작 스튜디오 로그' },
    { title: 'Night Shift', summary: '야간 빌드 기록과 오류 대응 메모를 쌓는 콘솔' },
    { title: 'Orbit OS', summary: '에이전트 실험 환경을 정리한 캠퍼스 운영 대시' },
    { title: 'Archive Bloom', summary: '활동 결과물을 전시처럼 모아 보는 결과물 정원' },
    { title: 'Scout Lens', summary: '리서치와 사용자 인터뷰를 빠르게 모으는 렌즈' },
    { title: 'Draft Dock', summary: '초안과 피드백을 오가며 다듬는 문서 정박지' },
    { title: 'Pulseboard', summary: '주간 진행률과 팀 템포를 공유하는 리듬 보드' },
    { title: 'Waveform', summary: '실험 로그와 결과 추세를 파형처럼 읽는 뷰어' },
    { title: 'Console Garden', summary: '작은 기능 실험을 쌓아두는 개발 온실' },
    { title: 'Thread Map', summary: '토론 흐름과 의사결정을 한눈에 연결하는 맵' },
    { title: 'Route Glass', summary: '사용자 여정을 투명하게 보는 서비스 경로판' },
    { title: 'Paper Pilot', summary: '기획서에서 프로토타입까지 연결하는 파일럿 룸' },
  ],
  '2기': [
    { title: 'Nebula Desk', summary: '에이전트 워크플로를 모듈형으로 묶는 운영 데스크' },
    { title: 'Spark Ledger', summary: '실험 아이디어와 검증 내역을 기록하는 스파크 원장' },
    { title: 'Agent Harbor', summary: '팀 에이전트를 역할별로 정리하는 협업 항구' },
    { title: 'Mirror Loop', summary: '시연 영상을 다시 보고 개선점을 남기는 피드백 루프' },
    { title: 'Story Engine', summary: '제품 스토리와 릴리즈 메시지를 만드는 엔진' },
    { title: 'Task Verse', summary: '프로젝트 작업을 우주 지형처럼 시각화한 태스크 맵' },
    { title: 'Kernel Note', summary: '핵심 인사이트만 남기는 요약 노트 시스템' },
    { title: 'Studio Radar', summary: '프로젝트 컨디션을 레이더처럼 점검하는 뷰어' },
    { title: 'Flow Terminal', summary: '학습 흐름을 단계별로 정리하는 터미널형 보드' },
    { title: 'Scout Track', summary: '사용자 조사와 실험 메모를 이어 붙이는 트랙' },
    { title: 'Memo Drift', summary: '짧은 아이디어 조각을 주제별로 모으는 메모 드리프트' },
    { title: 'Bridge Board', summary: '기획과 구현 사이 맥락을 이어 주는 브리지 보드' },
    { title: 'Orbit Clinic', summary: '문제 상황과 해결 과정을 기록하는 디버그 클리닉' },
    { title: 'Build Ferry', summary: '배포 파일과 체크리스트를 건네는 빌드 페리' },
    { title: 'Compass Stack', summary: '우선순위를 방향 감각처럼 보여 주는 스택 뷰' },
    { title: 'Helix Room', summary: '반복 개선 로그를 나선형으로 쌓는 실험 룸' },
    { title: 'Canvas Log', summary: '디자인 초안과 수정 이력을 함께 남기는 캔버스 로그' },
    { title: 'Delta Crew', summary: '팀별 변화를 빠르게 공유하는 운영 크루 보드' },
  ],
  '3기': [
    { title: 'Aurora Board', summary: '학습과 제작 흐름을 부드럽게 엮는 오로라 보드' },
    { title: 'Pulse Harbor', summary: '주간 작업 맥락을 정박시키는 펄스 허브' },
    { title: 'Agent Stage', summary: '역할별 에이전트 시연을 모으는 쇼케이스 스테이지' },
    { title: 'Beacon Loop', summary: '리더십 포인트를 반복 학습하는 비컨 루프' },
    { title: 'Drift Studio', summary: '개인 아이디어를 작은 프로젝트로 확장하는 스튜디오' },
    { title: 'Atlas Kit', summary: '리서치와 구현 자산을 묶어두는 아틀라스 킷' },
    { title: 'Circuit Bloom', summary: '프로토타입 개선 흐름을 전기 회로처럼 보는 보드' },
    { title: 'Archive Sense', summary: '결과물 품질과 완성도를 기록하는 센스 보드' },
    { title: 'Forge Notes', summary: '제작 과정의 시행착오를 정리하는 포지 노트' },
    { title: 'Tide Console', summary: '운영 흐름의 변화를 파도처럼 읽는 콘솔' },
    { title: 'Switch Camp', summary: '학습 전환 지점을 정리하는 스위치 캠프' },
    { title: 'Gravity Stack', summary: '핵심 우선순위를 끌어당기는 중력형 작업 스택' },
    { title: 'Lattice Room', summary: '팀 간 연결 구조를 격자처럼 정리하는 룸' },
    { title: 'Quarry Lab', summary: '문제 정의와 솔루션 탐색을 파고드는 실험실' },
    { title: 'Relay Foundry', summary: '작업 인수인계를 매끄럽게 만드는 릴레이 파운드리' },
    { title: 'Bloom Route', summary: '프로젝트 성장 경로를 한눈에 보는 라우트 보드' },
    { title: 'Scene Pilot', summary: '데모 시나리오와 스크립트를 구성하는 파일럿 뷰' },
    { title: 'Echo Harbor', summary: '팀 커뮤니케이션 로그를 차분히 모아 두는 허브' },
  ],
};

const cohortPalettes: Record<
  Cohort,
  readonly [bgStart: string, bgEnd: string, accent: string, line: string]
> = {
  '1기': ['#1f1236', '#07050d', '#faeb92', '#9b76ff'],
  '2기': ['#130f2d', '#06040c', '#9ad0ff', '#ff8bd9'],
  '3기': ['#161227', '#05040a', '#f7c86d', '#b69cff'],
};

const buildThumbnail = (title: string, cohort: Cohort, index: number) => {
  const [bgStart, bgEnd, accent, line] = cohortPalettes[cohort];
  const label = title
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 900" role="img" aria-label="${title}">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgStart}" />
          <stop offset="100%" stop-color="${bgEnd}" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="38%" r="58%">
          <stop offset="0%" stop-color="${line}" stop-opacity="0.42" />
          <stop offset="100%" stop-color="${line}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="900" height="900" fill="url(#bg)" rx="54" />
      <rect x="36" y="36" width="828" height="828" rx="34" fill="none" stroke="rgba(255,255,255,0.08)" />
      <circle cx="450" cy="360" r="${188 + (index % 4) * 10}" fill="url(#glow)" />
      <path d="M140 ${560 + (index % 5) * 14}C250 ${460 + (index % 3) * 18},380 470,520 385s208-38 248-108" fill="none" stroke="${line}" stroke-opacity="0.72" stroke-width="16" stroke-linecap="round" />
      <path d="M190 214c86-60 168-87 286-81 73 4 145 25 225 78" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="8" stroke-linecap="round" />
      <text x="72" y="108" fill="${accent}" font-family="Pretendard, Arial, sans-serif" font-size="28" letter-spacing="7">${cohort} PROJECT</text>
      <text x="72" y="670" fill="#f4f1f8" font-family="Pretendard, Arial, sans-serif" font-weight="700" font-size="110" letter-spacing="-5">${label}</text>
      <text x="72" y="758" fill="rgba(244,241,248,0.78)" font-family="Pretendard, Arial, sans-serif" font-size="34">${title}</text>
      <text x="72" y="812" fill="rgba(244,241,248,0.42)" font-family="Pretendard, Arial, sans-serif" font-size="22">PLAF ARCHIVE SERIES ${String(index + 1).padStart(2, '0')}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const buildProjectItem = (cohort: Cohort, seed: ProjectSeed, index: number): ArchiveItem => ({
  id: `${cohort}-${seed.title.toLowerCase().replace(/\s+/g, '-')}`,
  kind: 'project',
  cohort,
  title: seed.title,
  summary: seed.summary,
  thumbnail: buildThumbnail(seed.title, cohort, index),
  members: [`PLAF ${cohort} ${index + 1}팀`, `${3 + (index % 3)}명`],
  description: `PLAF ${cohort}의 가상 프로젝트 ${seed.title}는 ${seed.summary.toLowerCase()}를 목표로 설계한 시뮬레이션 아카이브입니다. 아이디어 정리, 구현, 회고 흐름을 한 화면에서 볼 수 있도록 구성했습니다.`,
});

export const projectItems: ArchiveItem[] = projectCohorts.flatMap((cohort) =>
  cohortSeeds[cohort].map((seed, index) => buildProjectItem(cohort, seed, index)),
);
