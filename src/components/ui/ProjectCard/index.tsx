import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTwitter,
} from '@fortawesome/free-brands-svg-icons';
import styles from './ProjectCard.module.css';
import type { IExperienceCompany } from '../../../models';
import { faLink } from '@fortawesome/free-solid-svg-icons';

interface ProjectCardProps {
  experience: IExperienceCompany;
  isVisible: boolean;
}

const ProjectCard = ({ experience, isVisible }: ProjectCardProps) => {
  return (
    <div className={`${styles.card} ${isVisible ? styles.animate : ''}`}>
      <div className={styles.box}>
        <img
          className={styles.cardImg}
          src={experience.logo}
          alt={experience.name}
        />
        <div className={styles.text}>{experience.name}</div>
        <div className={styles.period}>{experience.period}</div>
        <p className={styles.role}>{experience.role}</p>
        <p className={styles.description}>
          <span className={styles.labelMainAchievements}>
            Logro resaltante:
          </span>{' '}
          {experience.description}
        </p>
        <div className={styles.socialLinks}>
          {experience.socialLinks.facebook && (
            <a
              href={experience.socialLinks.facebook}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
          )}
          {experience.socialLinks.twitter && (
            <a
              href={experience.socialLinks.twitter}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FontAwesomeIcon icon={faTwitter} />
            </a>
          )}
          {experience.socialLinks.instagram && (
            <a
              href={experience.socialLinks.instagram}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          )}
          {experience.socialLinks.linkedin && (
            <a
              href={experience.socialLinks.linkedin}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FontAwesomeIcon icon={faLinkedinIn} />
            </a>
          )}
          {experience.socialLinks.website && (
            <a
              href={experience.socialLinks.website}
              target='_blank'
              rel='noopener noreferrer'
            >
              <FontAwesomeIcon icon={faLink} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
