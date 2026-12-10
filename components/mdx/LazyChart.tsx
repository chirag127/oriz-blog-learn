'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import type { ChartSpec } from './chart-spec';

// recharts (about 170 KB gzip) is never in the first-load bundle: it loads only for a chart near the viewport.
const ChartImpl = dynamic(() => import('./ChartImpl'), {
  ssr: false,
  loading: () => <div className="h-64 animate-pulse rounded-md bg-muted motion-reduce:animate-none" />,
});

export function LazyChart({ spec }: { readonly spec: ChartSpec }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || visible) return;
    if (typeof IntersectionObserver !== 'function') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div ref={ref} className="h-64 w-full" role="img" aria-label={`Chart: ${spec.title}`}>
      {visible ? <ChartImpl spec={spec} /> : <div className="h-64 rounded-md bg-muted/50" />}
    </div>
  );
}
