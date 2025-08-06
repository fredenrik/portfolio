import styles from './SkillBar.module.css';

interface SkillBarProps {
  skill: string;
  percentage: number;
  className: string;
  isVisible: boolean;
}

const SkillBar = ({ skill, percentage, className, isVisible }: SkillBarProps) => {
  return (
    <div className={styles.bars}>
      <div className={styles.info}>
        <span className={styles.textBars}>{skill}</span>
        <span className={styles.textBars}>{percentage}%</span>
      </div>
      <div className={styles.line}>
        <div
          className={`${styles.progress} ${className} ${isVisible ? styles.animate : ''}`}
          style={{ width: isVisible ? `${percentage}%` : '0%' }}
        ></div>
      </div>
    </div>
  );
};

export default SkillBar;
