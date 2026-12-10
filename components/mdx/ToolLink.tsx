import { ArrowUpRight, Wrench } from 'lucide-react';
import { resolveToolLink } from '@/lib/tools';

interface ToolLinkProps {
  readonly app: string;
  readonly tool?: string;
  readonly label: string;
}

/** Link card to a free oriz.in tool. Plain <a>: tools are other Workers on the same domain. */
export function ToolLink({ app, tool, label }: ToolLinkProps) {
  const target = resolveToolLink(app, tool);
  return (
    <a
      href={target.href}
      data-tool-link={`${app}/${tool ?? ''}`}
      className="not-prose group my-6 flex items-start gap-3 rounded-lg border bg-card p-4 no-underline transition-colors hover:border-foreground/30 hover:bg-accent"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
        <Wrench className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1 font-medium text-foreground">
          {label}
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </span>
        <span className="mt-0.5 block text-sm text-muted-foreground">
          {target.appName}: {target.description}
        </span>
      </span>
    </a>
  );
}
