import { TrendingUp, TrendingDown } from 'lucide-react';
import styles from '@/components/ui/StatCard.module.css';
import type { StatCard as StatCardType } from '@/types';

type StatCardProps = {
  data: StatCardType;
};

export default function StatCard({ data }: StatCardProps) {
  const isPositive = data.change >= 0;

  return (
    <div className={`${styles.card} ${styles[data.color]}`}>
      <div className={styles.header}>
        <p className={styles.label}>{data.label}</p>
        <div className={`${styles.badge} ${isPositive ? styles.badgeUp : styles.badgeDown}`}>
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          <span>{Math.abs(data.change)}%</span>
        </div>
      </div>
      <p className={styles.value}>{data.value}</p>
      <p className={styles.sub}>{data.changeLabel}</p>
      <div className={styles.bar}>
        <div className={styles.barFill} style={{ width: `${Math.min(Math.abs(data.change) * 5, 100)}%` }} />
      </div>
    </div>
  );
}
