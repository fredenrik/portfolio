import React from 'react';
import styles from './About.module.css';
import {
  faAngular, faAtlassian, faBitbucket, faConfluence,
  faCss,
  faCss3Alt,
  faDocker,
  faGithub,
  faGitlab,
  faJenkins,
  faJs,
  faMarkdown,
  faNode,
  faNpm,
  faReact
} from '@fortawesome/free-brands-svg-icons';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faEllipsisH} from '@fortawesome/free-solid-svg-icons';

const About: React.FC = () => {
  return (
    <section className={styles.about} id="about">
      <div className={styles.maxWidth}>
        <h2 className={styles.title}>Sobre mi</h2>
        <div className={styles.aboutContent}>
          <div className={`${styles.aboutContentLeft} ${styles.aboutContentColumn}`}>
            <img className={styles.aboutContentLeftImg} src="/images/profile-1.png" alt="Profile" />
          </div>
          <div className={styles.aboutContentRight}>
            <div className={styles.aboutContentRightText}>Soy un <span className={styles.aboutContentRightTextDetail}>Desarrollador de software</span></div>
            <p className={styles.aboutContentRightSummary}>
              especializado en el frontend, enfocado en crear soluciones digitales intuitivas y de alto rendimiento con tecnologías como React.js, React Native y Angular.
              A lo largo de mi carrera, he desarrollado proyectos para diversos sectores como fintech, retail y educación,  mejorando la experiencia de miles de usuarios y optimizando la eficiencia de las aplicaciones.
            </p>
            <div className={styles.aboutContentRightTechnologies}>
              <FontAwesomeIcon icon={faReact} className={styles.icon} />
              <FontAwesomeIcon icon={faAngular} className={styles.icon} />
              <FontAwesomeIcon icon={faJs} className={styles.icon} />
              <FontAwesomeIcon icon={faCss3Alt} className={styles.icon} />
              <FontAwesomeIcon icon={faCss} className={styles.icon} />
              <FontAwesomeIcon icon={faCss3Alt} className={styles.icon} />
              <FontAwesomeIcon icon={faNpm} className={styles.icon} />
              <FontAwesomeIcon icon={faNode} className={styles.icon} />
              <FontAwesomeIcon icon={faMarkdown} className={styles.icon} />
              <FontAwesomeIcon icon={faAtlassian} className={styles.icon} />
              <FontAwesomeIcon icon={faJenkins} className={styles.icon} />
              <FontAwesomeIcon icon={faDocker} className={styles.icon} />
              <FontAwesomeIcon icon={faGithub} className={styles.icon} />
              <FontAwesomeIcon icon={faGitlab} className={styles.icon} />
              <FontAwesomeIcon icon={faBitbucket} className={styles.icon} />
              <FontAwesomeIcon icon={faConfluence} className={styles.icon} />
              <FontAwesomeIcon icon={faEllipsisH} className={styles.icon} />

            </div>
            <a className={styles.aboutContentRightLink} href="#contact">Download CV</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
