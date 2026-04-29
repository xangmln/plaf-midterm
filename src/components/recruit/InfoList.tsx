import { useEffect, useRef, useState } from 'react';

type InfoListProps = {
  title: string;
  items: readonly string[];
  align?: 'left' | 'right';
};

type InfoListItemProps = {
  align: 'left' | 'right';
  children: string;
};

function InfoListItem({ align, children }: InfoListItemProps) {
  const ref = useRef<HTMLLIElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '-12% 0px -18%', threshold: 0.45 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={ref}
      className={`info-list__item ${isVisible ? 'is-visible' : ''}`.trim()}
      data-item-direction={align}
    >
      {children}
    </li>
  );
}

export default function InfoList({ title, items, align = 'left' }: InfoListProps) {
  return (
    <section className={`info-list info-list--${align}`}>
      <h3 className="info-list__title">{title}</h3>
      <ul className="info-list__items">
        {items.map((item) => (
          <InfoListItem key={item} align={align}>
            {item}
          </InfoListItem>
        ))}
      </ul>
    </section>
  );
}
