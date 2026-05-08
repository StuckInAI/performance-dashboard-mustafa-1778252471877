import styles from '@/pages/AnalyticsPage.module.css';
import Card from '@/components/ui/Card';
import MiniBarChart from '@/components/ui/MiniBarChart';
import type { ChartDataPoint } from '@/types';

const monthlyRevenue: ChartDataPoint[] = [
  { label: 'Jan', value: 52000 },
  { label: 'Feb', value: 61000 },
  { label: 'Mar', value: 58000 },
  { label: 'Apr', value: 74000 },
  { label: 'May', value: 69000 },
  { label: 'Jun', value: 83000 },
  { label: 'Jul', value: 77000 },
  { label: 'Aug', value: 91000 },
  { label: 'Sep', value: 87000 },
  { label: 'Oct', value: 95000 },
  { label: 'Nov', value: 102000 },
  { label: 'Dec', value: 112000 },
];

const conversionData: ChartDataPoint[] = [
  { label: 'W1', value: 3.2 },
  { label: 'W2', value: 4.1 },
  { label: 'W3', value: 3.8 },
  { label: 'W4', value: 5.2 },
  { label: 'W5', value: 4.7 },
  { label: 'W6', value: 6.1 },
];

const trafficData: ChartDataPoint[] = [
  { label: 'Mon', value: 4200 },
  { label: 'Tue', value: 6800 },
  { label: 'Wed', value: 5400 },
  { label: 'Thu', value: 7200 },
  { label: 'Fri', value: 6100 },
  { label: 'Sat', value: 3200 },
  { label: 'Sun', value: 2800 },
];

type Metric = { label: string; value: string; desc: string };

const metrics: Metric[] = [
  { label: 'Avg. Session', value: '4m 32s', desc: 'Duration per visit' },
  { label: 'Page Views', value: '1.2M', desc: 'Total this month' },
  { label: 'Conversion', value: '4.7%', desc: 'Visitor to lead' },
  { label: 'Churn Rate', value: '1.8%', desc: 'Monthly churn' },
  { label: 'MRR', value: '$42,100', desc: 'Monthly recurring' },
  { label: 'NPS Score', value: '72', desc: 'Net promoter' },
];

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.metricsGrid}>
        {metrics.map((m) => (
          <div key={m.label} className={styles.metricCard}>
            <p className={styles.metricLabel}>{m.label}</p>
            <p className={styles.metricValue}>{m.value}</p>
            <p className={styles.metricDesc}>{m.desc}</p>
          </div>
        ))}
      </div>

      <Card title="Monthly Revenue">
        <MiniBarChart data={monthlyRevenue} color="var(--color-accent)" height={200} />
      </Card>

      <div className={styles.chartsRow}>
        <Card title="Weekly Conversion Rate">
          <MiniBarChart data={conversionData} color="var(--color-success)" height={160} />
        </Card>
        <Card title="Traffic by Day">
          <MiniBarChart data={trafficData} color="var(--color-info)" height={160} />
        </Card>
      </div>
    </div>
  );
}
