import { UserPlus, RefreshCw, Trash2, LogIn } from 'lucide-react';
import styles from '@/components/ui/ActivityFeed.module.css';
import type { ActivityItem } from '@/types';

type ActivityFeedProps = {
  items: ActivityItem[];
};

const iconMap = {
  create: <UserPlus size={14} />,
  update: <RefreshCw size={14} />,
  delete: <Trash2 size={14} />,
  login: <LogIn size={14} />,
};

const colorMap = {
  create: styles.iconCreate,
  update: styles.iconUpdate,
  delete: styles.iconDelete,
  login: styles.iconLogin,
};

export default function ActivityFeed({ items }: ActivityFeedProps) {
  return (
    <div className={styles.feed}>
      {items.map((item) => (
        <div key={item.id} className={styles.item}>
          <div className={`${styles.icon} ${colorMap[item.type]}`}>
            {iconMap[item.type]}
          </div>
          <div className={styles.body}>
            <p className={styles.text}>
              <strong className={styles.user}>{item.user}</strong>
              {' '}{item.action}{' '}
              <span className={styles.target}>{item.target}</span>
            </p>
            <p className={styles.time}>{item.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
