import styles from './SectionHeader.module.css';

type Props = {
  label: string;
  title: string;
  subtitle?: string;
};

export const SectionHeader = ({ label, title, subtitle }: Props) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.label}>{label}</div>
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
};