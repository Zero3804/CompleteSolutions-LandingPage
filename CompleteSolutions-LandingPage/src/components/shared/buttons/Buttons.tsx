import styles from './Button.module.css';

type Props = {
  variant?: 'primary' | 'outline' | 'light';
  children: React.ReactNode;
  onClick?: () => void;
};

export const Button = ({
  variant = 'primary',
  children,
  onClick,
}: Props) => {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};