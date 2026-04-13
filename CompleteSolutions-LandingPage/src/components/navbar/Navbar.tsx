import { Button } from '../shared/buttons/Buttons';
import styles from './Navbar.module.css';

type Props = {
  onPartnerClick?: () => void;
};

export const Navbar = ({ onPartnerClick }: Props) => {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>
        BuildWithCS
        <span>Complete Solutions</span>
      </div>

      <div className={styles.links}>
        <a href="#">How it works</a>
        <a href="#">For partners</a>
        <a href="#">About</a>
      </div>

      <Button onClick={onPartnerClick}>
        Partner with us ↗
      </Button>
    </nav>
  );
};