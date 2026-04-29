import { useEffect, useRef, useState, type PropsWithChildren } from 'react';

type RevealBlockProps = PropsWithChildren<{
  className?: string;
  direction?: 'up' | 'left' | 'right';
}>;

export default function RevealBlock({
  children,
  className,
  direction = 'up',
}: RevealBlockProps) {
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
    <div
      ref={ref}
      className={`reveal-block ${className ?? ''} ${isVisible ? 'is-visible' : ''}`.trim()}
      data-reveal-direction={direction}
    >
      {children}
    </div>
  );
}
