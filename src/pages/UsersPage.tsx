import { useState } from 'react';
import styles from '@/pages/UsersPage.module.css';
import Card from '@/components/ui/Card';
import UserTable from '@/components/ui/UserTable';
import type { User } from '@/types';
import { Search, UserPlus } from 'lucide-react';

const allUsers: User[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin', status: 'active', joinedAt: 'Jan 12, 2025', avatar: 'A' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', role: 'Editor', status: 'active', joinedAt: 'Jan 10, 2025', avatar: 'B' },
  { id: '3', name: 'Carol White', email: 'carol@example.com', role: 'Viewer', status: 'pending', joinedAt: 'Jan 9, 2025', avatar: 'C' },
  { id: '4', name: 'David Lee', email: 'david@example.com', role: 'Editor', status: 'inactive', joinedAt: 'Dec 22, 2024', avatar: 'D' },
  { id: '5', name: 'Eva Green', email: 'eva@example.com', role: 'Viewer', status: 'active', joinedAt: 'Dec 18, 2024', avatar: 'E' },
  { id: '6', name: 'Frank Harris', email: 'frank@example.com', role: 'Editor', status: 'active', joinedAt: 'Dec 10, 2024', avatar: 'F' },
  { id: '7', name: 'Grace Kim', email: 'grace@example.com', role: 'Viewer', status: 'inactive', joinedAt: 'Nov 30, 2024', avatar: 'G' },
  { id: '8', name: 'Hank Brown', email: 'hank@example.com', role: 'Admin', status: 'active', joinedAt: 'Nov 20, 2024', avatar: 'H' },
];

export default function UsersPage() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive' | 'pending'>('all');

  const filtered = allUsers.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || u.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className={styles.page}>
      <div className={styles.summaryRow}>
        <div className={styles.summaryCard}>
          <p className={styles.summaryValue}>{allUsers.length}</p>
          <p className={styles.summaryLabel}>Total Users</p>
        </div>
        <div className={styles.summaryCard}>
          <p className={styles.summaryValue}>{allUsers.filter(u => u.status === 'active').length}</p>
          <p className={styles.summaryLabel}>Active</p>
        </div>
        <div className={styles.summaryCard}>
          <p className={styles.summaryValue}>{allUsers.filter(u => u.status === 'pending').length}</p>
          <p className={styles.summaryLabel}>Pending</p>
        </div>
        <div className={styles.summaryCard}>
          <p className={styles.summaryValue}>{allUsers.filter(u => u.status === 'inactive').length}</p>
          <p className={styles.summaryLabel}>Inactive</p>
        </div>
      </div>

      <Card
        title="All Users"
        action={
          <button className={styles.addBtn}>
            <UserPlus size={14} />
            <span>Add User</span>
          </button>
        }
      >
        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <Search size={14} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search users…"
              value={search}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          <div className={styles.filters}>
            {(['all', 'active', 'inactive', 'pending'] as const).map((f) => (
              <button
                key={f}
                className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <UserTable users={filtered} />
      </Card>
    </div>
  );
}
