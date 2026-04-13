import styles from './OurProcess.module.css';
import { StepCard } from './StepCard';
import { SectionHeader } from '../shared/sectionheader/SectionHeader';

export const OurProcess = () => {
  return (
    <section className={styles.wrapper}>
    <SectionHeader
  label="Our process"
  title="From insight to industry product"
  subtitle="We work alongside partners who understand their industry's pain points — then we bring the technical acumen to turn that knowledge into software." 
  />

      <div className={styles.grid}>
        <StepCard
          number="1"
          title="Identify the gap"
          description="We partner with industry insiders to find the workflow problems no existing tool solves well."
        />
        <StepCard
          number="2"
          title="Build together"
          description="Our team designs and develops the product with your deep domain knowledge guiding every decision."
        />
        <StepCard
          number="3"
          title="Sell to the whole industry"
          description="You open doors; we power the product. Together we bring the solution to every business in your space."
        />
      </div>
    </section>
  );
};