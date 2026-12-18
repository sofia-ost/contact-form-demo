import styles from './styles.module.scss';

const LoadingAnimation = ({
  color = 'var(--color-white)',
  size = 2.8,
}: {
  color?: string;
  size?: number;
}) => {
  if (typeof window !== 'undefined') {
    document.documentElement.style.setProperty('--loading-color', color);
  }

  return (
    <div className={styles.spinner} style={{ height: `${size}rem`, width: `${size}rem` }}>
      <div className={styles.spinner_dot} />
      <div className={styles.spinner_dot} />
      <div className={styles.spinner_dot} />
      <div className={styles.spinner_dot} />
      <div className={styles.spinner_dot} />
      <div className={styles.spinner_dot} />
      <div className={styles.spinner_dot} />
      <div className={styles.spinner_dot} />
    </div>
  );
};

export default LoadingAnimation;
