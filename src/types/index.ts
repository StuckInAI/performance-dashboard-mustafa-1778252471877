export type NavItem = {
  label: string;
  path: string;
  icon: string;
};

export type StatCard = {
  id: string;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  color: 'accent' | 'success' | 'warning' | 'danger' | 'info';
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  joinedAt: string;
  avatar: string;
};

export type ActivityItem = {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  type: 'create' | 'update' | 'delete' | 'login';
};

export type ChartDataPoint = {
  label: string;
  value: number;
  secondary?: number;
};
