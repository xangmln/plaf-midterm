import { useEffect, useRef, useState, type PropsWithChildren } from 'react';

export default function RevealBlock({ children }: PropsWithChildren) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal-block ${isVisible ? 'is-visible' : ''}`.trim()}>
      {children}
    </div>
  );
}
