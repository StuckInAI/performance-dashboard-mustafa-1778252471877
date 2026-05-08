import styles from '@/components/ui/UserTable.module.css';
import type { User } from '@/types';

type UserTableProps = {
  users: User[];
};

export default function UserTable({ users }: UserTableProps) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>User</th>
            <th className={styles.th}>Role</th>
            <th className={styles.th}>Status</th>
            <th className={styles.th}>Joined</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className={styles.row}>
              <td className={styles.td}>
                <div className={styles.userCell}>
                  <div className={styles.avatar}>{user.avatar}</div>
                  <div>
                    <p className={styles.name}>{user.name}</p>
                    <p className={styles.email}>{user.email}</p>
                  </div>
                </div>
              </td>
              <td className={styles.td}>
                <span className={styles.role}>{user.role}</span>
              </td>
              <td className={styles.td}>
                <span className={`${styles.status} ${styles[user.status]}`}>
                  {user.status}
                </span>
              </td>
              <td className={styles.td}>
                <span className={styles.date}>{user.joinedAt}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
