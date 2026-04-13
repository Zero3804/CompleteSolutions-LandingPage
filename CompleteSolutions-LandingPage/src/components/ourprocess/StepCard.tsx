import styles from './OurProcess.module.css';

type Props = {
  number: string;
  title: string;
  description: string;
};

export const StepCard = ({ number, title, description }: Props) => {
  return (
    <div className={styles.card}>
      <div className={styles.number}>{number}</div>

      <h3 className={styles.title}>{title}</h3>

      <p className={styles.description}>{description}</p>
    </div>
  );
};