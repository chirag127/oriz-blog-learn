import type { ReactNode } from 'react';
import { lookupGlossaryTerm } from '@/lib/glossary';

interface TermProps {
  readonly term: string;
  readonly id: string;
  readonly children?: ReactNode;
}

/**
 * Inline glossary popover built with the native HTML popover API: no JavaScript, works with keyboard
 * and closes on Escape or a click outside. Inserted at build time by lib/remark-glossary.ts.
 */
export function Term({ term, id, children }: TermProps) {
  const entry = lookupGlossaryTerm(term);
  if (!entry) return <>{children}</>;
  const popoverId = `term-${id}`;
  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        className="cursor-help border-b border-dotted border-current bg-transparent p-0 font-[inherit] text-inherit hover:text-foreground"
        aria-describedby={popoverId}
      >
        {children}
      </button>
      <span
        id={popoverId}
        popover="auto"
        role="tooltip"
        className="m-auto max-w-sm rounded-lg border bg-popover p-4 text-sm text-popover-foreground shadow-lg backdrop:bg-black/20"
      >
        <span className="block font-semibold">{entry.term}</span>
        <span className="block text-xs text-muted-foreground">{entry.short}</span>
        <span className="mt-2 block leading-relaxed">{entry.definition}</span>
      </span>
    </>
  );
}
