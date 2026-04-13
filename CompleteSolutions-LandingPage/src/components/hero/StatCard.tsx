import styles from './Hero.module.css';

type Props = {
  value: string;
  label: string;
};

export const StatCard = ({ value, label }: Props) => {
  return (
    <div className={styles.statCard}>
      <div className={styles.statValue}>{value}</div>
      <div className={styles.statLabel}>{label}</div>
    </div>
  );
};