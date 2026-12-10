import { type ChartSpec, chartSeries, formatValue } from './chart-spec';
import { LazyChart } from './LazyChart';

interface ChartProps {
  readonly spec: ChartSpec;
}

/**
 * A small data chart. The static HTML holds a data table (readable without JavaScript and by search engines);
 * recharts loads only when the chart scrolls near the viewport.
 */
export function Chart({ spec }: ChartProps) {
  const series = chartSeries(spec);
  return (
    <figure className="not-prose my-8 rounded-lg border bg-card p-4">
      <figcaption className="mb-3 text-sm font-semibold text-foreground">{spec.title}</figcaption>
      <LazyChart spec={spec} />
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground">
          Show the data as a table
        </summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b">
                <th className="py-1.5 pr-4 font-medium">{spec.xKey}</th>
                {series.map((s) => (
                  <th key={s.key} className="py-1.5 pr-4 font-medium">
                    {s.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {spec.data.map((row) => (
                <tr key={String(row[spec.xKey])} className="border-b last:border-0">
                  <td className="py-1.5 pr-4">{formatValue(row[spec.xKey])}</td>
                  {series.map((s) => (
                    <td key={s.key} className="py-1.5 pr-4 tabular-nums">
                      {formatValue(row[s.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
