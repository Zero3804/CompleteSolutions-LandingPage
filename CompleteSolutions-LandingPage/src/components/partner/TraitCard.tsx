import styles from './Partner.module.css';

type Props = {
  title: string;
  description: string;
};

export const TraitCard = ({ title, description }: Props) => {
  return (
    <div className={styles.card}>
      <div className={styles.dot}></div>

      <div>
        <h4 className={styles.cardTitle}>{title}</h4>
        <p className={styles.cardText}>{description}</p>
      </div>
    </div>
  );
};