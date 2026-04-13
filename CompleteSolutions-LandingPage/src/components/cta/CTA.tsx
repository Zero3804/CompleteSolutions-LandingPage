import { Button } from '../shared/buttons/Buttons';
import styles from './CTA.module.css';

type Props = {
  onClick?: () => void;
};

export const CTA = ({ onClick }: Props) => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.container}>
        <div>
          <h2 className={styles.heading}>
            Let's build something your industry needs
          </h2>
          <p className={styles.subtext}>
            Start a conversation. No commitment, just a conversation about the opportunity.
          </p>
        </div>

        <Button onClick={onClick}>
          Get in touch ↗
        </Button>
      </div>
    </section>
  );
};