import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo}>BuildWithCS</div>

      <div className={styles.center}>
        Complete Solutions — buildwithcs.com
      </div>

      <div className={styles.right}>© 2026</div>
    </footer>
  );
};