import React from 'react';
import styles from './PortfolioCard.module.css';

interface PortfolioCardProps {
  icon: string;
  title: string;
  description: string;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ title, description }) => {
  return (
    <div className={styles.card}>
      <div className={styles.box}>
        {/*<i className={icon}></i>*/}
        <div className={styles.title}>{title}</div>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default PortfolioCard;

