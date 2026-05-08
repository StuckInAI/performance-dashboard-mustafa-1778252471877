import styles from '@/components/ui/MiniBarChart.module.css';
import type { ChartDataPoint } from '@/types';

type MiniBarChartProps = {
  data: ChartDataPoint[];
  color?: string;
  height?: number;
};

export default function MiniBarChart({ data, color = 'var(--color-accent)', height = 120 }: MiniBarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className={styles.wrapper} style={{ height }}>
      <div className={styles.bars}>
        {data.map((d, i) => (
          <div key={i} className={styles.barGroup}>
            <div
              className={styles.bar}
              style={{
                height: `${(d.value / max) * 100}%`,
                background: color,
              }}
              title={`${d.label}: ${d.value}`}
            />
          </div>
        ))}
      </div>
      <div className={styles.labels}>
        {data.map((d, i) => (
          <span key={i} className={styles.label}>{d.label}</span>
        ))}
      </div>
    </div>
  );
}
