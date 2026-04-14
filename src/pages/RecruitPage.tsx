import SectionShell from '../components/common/SectionShell';
import InfoList from '../components/recruit/InfoList';
import { recruitContent } from '../content/recruit';
import '../styles/recruit.css';

export default function RecruitPage() {
  return (
    <SectionShell
      eyebrow="Recruit"
      title="모집 안내"
      description={recruitContent.description}
    >
      <div className="recruit-hero">
        <strong className="recruit-hero__status">{recruitContent.status}</strong>
      </div>
      <div className="recruit-layout">
        <InfoList title="Who We’re Looking For" items={recruitContent.audiences} />
        <InfoList title="Process" items={recruitContent.process} />
        <InfoList title="Schedule" items={recruitContent.schedule} />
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
