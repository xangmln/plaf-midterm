import { Fragment } from 'react';
import { useOutletContext } from 'react-router-dom';
import type { AppShellOutletContext } from '../app/AppShell';
import SectionShell from '../components/common/SectionShell';
import RevealBlock from '../components/common/RevealBlock';
import HeroStatement from '../components/home/HeroStatement';
import RoadmapFlow from '../components/home/RoadmapFlow';
import CultureStrip from '../components/home/CultureStrip';
import SponsorLink from '../components/home/SponsorLink';
import {
  cultureStatements,
  heroContent,
  roadmapSteps,
  sponsor,
} from '../content/home';
import '../styles/home.css';

export default function HomePage() {
  const outletContext = useOutletContext<AppShellOutletContext | undefined>();
  const homeIntroKey = outletContext?.homeIntroKey ?? 0;

  return (
    <Fragment key={homeIntroKey}>
      <HeroStatement {...heroContent} />

      <RevealBlock>
        <SectionShell
          eyebrow="About"
          title="AI agent를 활용해 배우고, 실험하고, 완성합니다."
          description="PLAF는 개념을 배우는 데서 멈추지 않고, 직접 만들고 팀으로 확장하는 흐름을 중심에 둡니다."
        />
      </RevealBlock>

      <RevealBlock>
        <SectionShell
          eyebrow="Roadmap"
          title="기초에서 프로젝트 완성까지"
          description="PLAF의 학습 흐름은 네 단계로 이어집니다."
        >
          <RoadmapFlow steps={roadmapSteps} />
        </SectionShell>
      </RevealBlock>

      <RevealBlock>
        <SectionShell eyebrow="Why Join" title="같이 배우고 같이 만든다.">
          <CultureStrip statements={cultureStatements} />
        </SectionShell>
      </RevealBlock>

      <RevealBlock>
        <SectionShell
          eyebrow="Sponsor"
          title="후원사"
          className="section-shell--sponsor"
        >
          <SponsorLink {...sponsor} />
        </SectionShell>
      </RevealBlock>
    </Fragment>
  );
}
