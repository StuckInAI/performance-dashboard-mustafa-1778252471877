import styles from '@/pages/DashboardPage.module.css';
import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import MiniBarChart from '@/components/ui/MiniBarChart';
import ActivityFeed from '@/components/ui/ActivityFeed';
import UserTable from '@/components/ui/UserTable';
import type { StatCard as StatCardType, ActivityItem, ChartDataPoint, User } from '@/types';

const stats: StatCardType[] = [
  { id: '1', label: 'Total Revenue', value: '$84,231', change: 12.4, changeLabel: 'vs last month', color: 'accent' },
  { id: '2', label: 'Active Users', value: '12,847', change: 8.1, changeLabel: 'vs last month', color: 'success' },
  { id: '3', label: 'New Orders', value: '3,402', change: -2.3, changeLabel: 'vs last month', color: 'warning' },
  { id: '4', label: 'Bounce Rate', value: '24.6%', change: -5.7, changeLabel: 'vs last month', color: 'info' },
];

const revenueData: ChartDataPoint[] = [
  { label: 'Jan', value: 65000 },
  { label: 'Feb', value: 72000 },
  { label: 'Mar', value: 68000 },
  { label: 'Apr', value: 81000 },
  { label: 'May', value: 75000 },
  { label: 'Jun', value: 90000 },
  { label: 'Jul', value: 84231 },
];

const usersData: ChartDataPoint[] = [
  { label: 'Mon', value: 1200 },
  { label: 'Tue', value: 1800 },
  { label: 'Wed', value: 1400 },
  { label: 'Thu', value: 2200 },
  { label: 'Fri', value: 1900 },
  { label: 'Sat', value: 900 },
  { label: 'Sun', value: 700 },
];

const activity: ActivityItem[] = [
  { id: '1', user: 'Alice Johnson', action: 'created account', target: 'New Project Alpha', time: '2 min ago', type: 'create' },
  { id: '2', user: 'Bob Smith', action: 'updated', target: 'Q4 Report', time: '15 min ago', type: 'update' },
  { id: '3', user: 'Carol White', action: 'signed in from', target: 'San Francisco, CA', time: '1 hr ago', type: 'login' },
  { id: '4', user: 'David Lee', action: 'deleted', target: 'Old Campaign', time: '3 hrs ago', type: 'delete' },
  { id: '5', user: 'Eva Green', action: 'created', target: 'Newsletter Draft', time: '5 hrs ago', type: 'create' },
];

const recentUsers: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'active', joinedAt: 'Jan 12, 2025', avatar: 'A' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'active', joinedAt: 'Jan 10, 2025', avatar: 'B' },
  { id: '3', name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'pending', joinedAt: 'Jan 9, 2025', avatar: 'C' },
  { id: '4', name: 'David Lee', email: 'david@example.com', role: 'Editor', status: 'inactive', joinedAt: 'Dec 22, 2024', avatar: 'D' },
];

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={styles.statsGrid}>
        {stats.map((s) => (
          <StatCard key={s.id} data={s} />
        ))}
      </div>

      <div className={styles.chartsRow}>
        <Card title="Revenue Overview" className={styles.chartLarge}>
          <MiniBarChart data={revenueData} color="var(--color-accent)" height={160} />
        </Card>
        <Card title="Daily Active Users" className={styles.chartSmall}>
          <MiniBarChart data={usersData} color="var(--color-success)" height={160} />
        </Card>
      </div>

      <div className={styles.bottomRow}>
        <Card title="Recent Users" className={styles.tableCard}>
          <UserTable users={recentUsers} />
        </Card>
        <Card title="Recent Activity" className={styles.activityCard}>
          <ActivityFeed items={activity} />
        </Card>
      </div>
    </div>
  );
}
