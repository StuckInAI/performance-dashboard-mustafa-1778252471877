import styles from '@/components/ui/Card.module.css';

type CardProps = {
  title?: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
};

export default function Card({ title, children, className, action }: CardProps) {
  return (
    <div className={`${styles.card}${className ? ' ' + className : ''}`}>
      {(title || action) && (
        <div className={styles.header}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {action && <div className={styles.action}>{action}</div>}
        </div>
      )}
      <div className={styles.body}>{children}</div>
    </div>
  );
}
