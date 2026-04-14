import { useEffect } from 'react';
import type { ArchiveItem } from '../../types/content';

type ArchiveModalProps = {
  item: ArchiveItem | null;
  onClose: () => void;
};

export default function ArchiveModal({ item, onClose }: ArchiveModalProps) {
  useEffect(() => {
    if (!item) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) {
    return null;
  }

  return (
    <div className="archive-modal-backdrop" onClick={onClose}>
      <div
        className="archive-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="archive-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="archive-modal__close"
          onClick={onClose}
          aria-label="프로젝트 상세 닫기"
        >
          닫기
        </button>
        <div className="archive-modal__hero">
          <img src={item.thumbnail} alt="" className="archive-modal__image" />
          <div className="archive-modal__copy">
            <p className="archive-modal__eyebrow">{item.cohort} 프로젝트</p>
            <h2 id="archive-modal-title">{item.title}</h2>
            <p className="archive-modal__summary">{item.summary}</p>
            <p className="archive-modal__members">{item.members.join(', ')}</p>
          </div>
        </div>
        <p className="archive-modal__description">{item.description}</p>
      </div>
    </div>
  );
}
