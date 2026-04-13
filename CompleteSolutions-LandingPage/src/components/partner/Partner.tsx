import { SectionHeader } from '../shared/sectionheader/SectionHeader';
import styles from './Partner.module.css';
import { TraitCard } from './TraitCard';
import { Button } from '../shared/buttons/Buttons';

export const Partner = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* LEFT */}
        <div className={styles.content}>
          <SectionHeader
          label="Who we partner with"
          title="Industry experts ready to build something lasting"
          />

          <p className={styles.text}>
            Our ideal partners aren't software companies — they're the people
            who know their industry inside out and have seen the same inefficiencies for years.
          </p>

          <p className={styles.text}>
            You bring the relationships and domain knowledge. We bring the product acumen,
            engineering, and go-to-market playbook.
          </p>

          <Button>
            See how it works ↗
          </Button>
        </div>

        {/* RIGHT */}
        <div className={styles.traits}>
          <TraitCard
            title="Deep industry network"
            description="You have relationships with the businesses who would benefit from the product we build together."
          />
          <TraitCard
            title="A clear problem worth solving"
            description="You've seen a recurring pain point that no off-the-shelf tool addresses for your industry."
          />
          <TraitCard
            title="Appetite for long-term partnership"
            description="You're interested in shared ownership of a product, not just a one-time consulting engagement."
          />
          <TraitCard
            title="Credibility in your niche"
            description="Industry peers respect your experience — which gives the product a trusted voice from day one."
          />
        </div>
      </div>
    </section>
  );
};