import { useRef } from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { useContactForm } from '../../hooks/useContactForm';

import type { IContactInfo as ContactInfoType, ContactFormField } from '../../models';
import styles from './Contact.module.css';
import ContactInfo from '../../components/layout/ContactInfo';
import ContactForm from '../../components/layout/ContactForm';

const Contact: React.FC = () => {
  const contactRef = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(contactRef, {
    threshold: 0.2
  });

  const contactFormHook = useContactForm();

  const contactInfo: ContactInfoType = {
    title: "Ponte en contacto",
    description: "¿Tienes un proyecto en mente? ¡Hablemos! Estoy disponible para nuevos proyectos y colaboraciones.",
    email: "tu.email@ejemplo.com",
    phone: "+1 234 567 890",
    address: "Ciudad, País",
    socialLinks: {
      facebook: "https://facebook.com/tuperfil",
      twitter: "https://twitter.com/tuperfil",
      linkedin: "https://linkedin.com/in/tuperfil",
      github: "https://github.com/tuperfil",
      instagram: "https://instagram.com/tuperfil"
    }
  };

  const formFields: ContactFormField[] = [
    {
      name: 'name',
      type: 'text',
      placeholder: 'Tu nombre completo',
      required: true
    },
    {
      name: 'email',
      type: 'email',
      placeholder: 'tu.email@ejemplo.com',
      required: true
    },
    {
      name: 'subject',
      type: 'text',
      placeholder: 'Asunto del mensaje',
      required: true
    },
    {
      name: 'message',
      type: 'textarea',
      placeholder: 'Escribe tu mensaje aquí...',
      required: true,
      rows: 5
    }
  ];

  return (
    <section className={styles.contact} id="contact" ref={contactRef}>
      <div className={styles.maxWidth}>
        <h2 className={`${styles.title} ${hasIntersected ? styles.animate : ''}`}>
          Contacto
        </h2>

        <div className={`${styles.contactContent} ${hasIntersected ? styles.animate : ''}`}>
          <div className={styles.column}>
            <ContactInfo
              contactInfo={contactInfo}
              isVisible={hasIntersected}
            />
          </div>

          <div className={styles.column}>
            <ContactForm
              fields={formFields}
              formHook={contactFormHook}
              isVisible={hasIntersected}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
