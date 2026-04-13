import { Button } from '../shared/buttons/Buttons';
import styles from './Hero.module.css';
import { StatCard } from './StatCard';

export const Hero = () => {
  return (
    <section className={styles.hero}>
      {/* Left */}
      <div className={styles.content}>
        <div className={styles.eyebrow}>Software venture studio</div>

        <h1 className={styles.heading}>
          We build the tools your industry is missing
        </h1>

        <p className={styles.subtext}>
          Complete Solutions partners with industry leaders to identify,
          build, and distribute niche software — then goes to market together.
        </p>

        <div className={styles.buttons}>
          <Button>
            Explore a partnership ↗
          </Button>
          <Button variant = "outline">
            How it works
          </Button>
        </div>
      </div>

      {/* Right */}
      <div className={styles.visual}>
        <div className={styles.statsHeader}>By the numbers</div>

        <div className={styles.grid}>
          <StatCard value="3x" label="faster to market vs. in-house builds" />
          <StatCard value="100%" label="niche-focused, no generic software" />
          <StatCard value="Co-own" label="the product and revenue with you" />
          <StatCard value="Full" label="distribution to your industry network" />
        </div>
      </div>
    </section>
  );
}; 