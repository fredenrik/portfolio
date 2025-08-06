import React from 'react';
import PortfolioCard from '../../components/ui/PortfolioCard';
import styles from './Portfolio.module.css';

const Portfolio: React.FC = () => {
  const services = [
    {
      icon: "fas fa-paint-brush",
      title: "Web Design",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto doloremque earum facere mollitia necessitatibus"
    },
    {
      icon: "fas fa-chart-line",
      title: "Advertising",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto doloremque earum facere mollitia necessitatibus"
    },
    {
      icon: "fas fa-code",
      title: "App Design",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto doloremque earum facere mollitia necessitatibus"
    }
  ];

  return (
    <section className={styles.portfolio} id="portfolio">
      <div className={styles.maxWidth}>
        <h2 className={styles.title}>My services</h2>
        <div className={styles.portfolioContent}>
          {services.map((service, index) => (
            <PortfolioCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
