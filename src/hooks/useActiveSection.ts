import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? 'about');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const updateFromBottomOrVisible = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      // Prefer the first section intersecting the upper viewport band in DOM order
      let chosen: string | null = null;
      let highestRatio = 0;

      for (const id of sectionIds) {
        const ratio = visibleRatios.get(id) ?? 0;
        if (ratio > highestRatio) {
          highestRatio = ratio;
          chosen = id;
        }
      }

      if (chosen) {
        setActiveSection(chosen);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleRatios.set(id, Math.max(entry.intersectionRatio, 0.01));
          } else {
            visibleRatios.delete(id);
          }
        }
        updateFromBottomOrVisible();
      },
      {
        rootMargin: '-18% 0px -62% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    const handleScrollEdge = () => {
      if (window.scrollY < 80) {
        setActiveSection(sectionIds[0]);
      } else if (
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48
      ) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
      }
    };

    handleScrollEdge();
    window.addEventListener('scroll', handleScrollEdge, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollEdge);
    };
  }, [sectionIds]);

  return activeSection;
}
