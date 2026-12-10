import { AlertTriangle, CheckCircle2, Info, Lightbulb } from 'lucide-react';
import type { ReactNode } from 'react';

type CalloutType = 'info' | 'warning' | 'tip' | 'success';

const STYLES: Record<CalloutType, { icon: ReactNode; className: string }> = {
  info: { icon: <Info className="size-4" aria-hidden="true" />, className: 'border-sky-500/40 bg-sky-500/5' },
  warning: {
    icon: <AlertTriangle className="size-4" aria-hidden="true" />,
    className: 'border-amber-500/50 bg-amber-500/5',
  },
  tip: { icon: <Lightbulb className="size-4" aria-hidden="true" />, className: 'border-violet-500/40 bg-violet-500/5' },
  success: {
    icon: <CheckCircle2 className="size-4" aria-hidden="true" />,
    className: 'border-emerald-500/40 bg-emerald-500/5',
  },
};

interface CalloutProps {
  readonly type?: CalloutType;
  readonly title?: string;
  readonly children?: ReactNode;
}

export function Callout({ type = 'info', title, children }: CalloutProps) {
  const style = STYLES[type] ?? STYLES.info;
  return (
    <aside className={`not-prose my-6 rounded-lg border-l-4 border p-4 text-sm ${style.className}`}>
      {title && (
        <p className="mb-1 flex items-center gap-2 font-semibold text-foreground">
          {style.icon}
          {title}
        </p>
      )}
      <div className="space-y-2 text-foreground/90 [&_a]:underline [&_p]:leading-relaxed">{children}</div>
    </aside>
  );
}
