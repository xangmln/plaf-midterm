import SectionShell from '../components/common/SectionShell';
import RevealBlock from '../components/common/RevealBlock';
import InfoList from '../components/recruit/InfoList';
import { recruitContent } from '../content/recruit';
import '../styles/recruit.css';

const confettiPieces = [
  'ribbon-one',
  'dot-one',
  'star-one',
  'arc-one',
  'dot-two',
  'ribbon-two',
  'star-two',
  'arc-two',
  'dot-three',
  'star-three',
  'pill-one',
  'dot-four',
  'ribbon-three',
  'dot-five',
  'star-four',
  'arc-three',
  'dot-six',
  'pill-two',
] as const;

export default function RecruitPage() {
  return (
    <SectionShell className="section-shell--recruit">
      <div className="recruit-hero">
        <div className="recruit-hero__confetti-field" aria-hidden="true">
          {confettiPieces.map((piece) => (
            <span
              key={piece}
              className={`recruit-hero__confetti-piece recruit-hero__confetti-piece--${piece}`}
            />
          ))}
        </div>
        <h1 className="recruit-hero__status" aria-label={recruitContent.status}>
          <span
            className="recruit-hero__status-layer recruit-hero__status-layer--outline"
            aria-hidden="true"
          >
            {recruitContent.status}
          </span>
          <span
            className="recruit-hero__status-layer recruit-hero__status-layer--fill"
            aria-hidden="true"
          >
            {recruitContent.status}
          </span>
        </h1>
      </div>
      <div className="recruit-layout">
        <RevealBlock className="recruit-reveal recruit-reveal--audience" direction="left">
          <InfoList title="모집 대상" items={recruitContent.audiences} />
        </RevealBlock>
        <RevealBlock className="recruit-reveal recruit-reveal--schedule" direction="right">
          <InfoList title="모집 일정" items={recruitContent.schedule} align="right" />
        </RevealBlock>
      </div>
      <a
        href={recruitContent.contact.href}
        target="_blank"
        rel="noreferrer"
        className="recruit-contact"
      >
        {recruitContent.contact.label}
      </a>
    </SectionShell>
  );
}
