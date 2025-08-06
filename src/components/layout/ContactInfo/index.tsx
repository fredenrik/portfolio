import type { IContactInfo } from '../../../models';
import styles from './ContactInfo.module.css';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faFacebookF, faGithub, faInstagram, faLinkedinIn, faTwitter} from '@fortawesome/free-brands-svg-icons';

interface ContactInfoProps {
  contactInfo: IContactInfo;
  isVisible: boolean;
}

const ContactInfo = ({ contactInfo, isVisible }: ContactInfoProps) => {
  const { title, description, email, phone, address, socialLinks } = contactInfo;

  return (
    <div className={`${styles.leftSide} ${isVisible ? styles.animate : ''}`}>
      <div className={styles.text}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className={styles.details}>
        <div className={styles.topic}>
          <span className={styles.icon}>📧</span>
          <div className={styles.info}>
            <div className={styles.head}>Email</div>
            <div className={styles.sub}>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
          </div>
        </div>

        <div className={styles.topic}>
          <span className={styles.icon}>📱</span>
          <div className={styles.info}>
            <div className={styles.head}>Teléfono</div>
            <div className={styles.sub}>
              <a href={`tel:${phone}`}>{phone}</a>
            </div>
          </div>
        </div>

        <div className={styles.topic}>
          <span className={styles.icon}>📍</span>
          <div className={styles.info}>
            <div className={styles.head}>Ubicación</div>
            <div className={styles.sub}>{address}</div>
          </div>
        </div>
      </div>

      <div className={styles.socialLinks}>
        {socialLinks.facebook && (
          <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faFacebookF} />
          </a>
        )}
        {socialLinks.twitter && (
          <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faTwitter} />
          </a>
        )}
        {socialLinks.linkedin && (
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faLinkedinIn} />
          </a>
        )}
        {socialLinks.github && (
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faGithub} />
          </a>
        )}
        {socialLinks.instagram && (
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
        )}
      </div>
    </div>
  );
};

export default ContactInfo;
