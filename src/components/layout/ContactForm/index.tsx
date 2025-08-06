
import type { ContactFormField } from '../../../models';
import type { UseContactFormReturn } from '../../../hooks/useContactForm';
import styles from './ContactForm.module.css';

interface ContactFormProps {
  fields: ContactFormField[];
  formHook: UseContactFormReturn;
  isVisible: boolean;
}

const ContactForm = ({ fields, formHook, isVisible }: ContactFormProps) => {
  const { formData, errors, isSubmitting, isSuccess, handleChange, handleSubmit } = formHook;

  return (
    <div className={`${styles.rightSide} ${isVisible ? styles.animate : ''}`}>
      <div className={styles.text}>
        <h3>Envíame un mensaje</h3>
        <p>Completa el formulario y me pondré en contacto contigo pronto.</p>
      </div>

      {isSuccess && (
        <div className={styles.successMessage}>
          ¡Mensaje enviado correctamente! Te responderé pronto.
        </div>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        {fields.map((field) => {
          const { name, type, placeholder, required, rows } = field;
          const value = formData[name];
          const error = errors[name];

          return (
            <div key={name} className={styles.inputBox}>
              {type === 'textarea' ? (
                <textarea
                  name={name}
                  value={value}
                  onChange={handleChange}
                  placeholder={placeholder}
                  required={required}
                  rows={rows}
                  className={`${styles.input} ${error ? styles.error : ''}`}
                  disabled={isSubmitting}
                />
              ) : (
                <input
                  type={type}
                  name={name}
                  value={value}
                  onChange={handleChange}
                  placeholder={placeholder}
                  required={required}
                  className={`${styles.input} ${error ? styles.error : ''}`}
                  disabled={isSubmitting}
                />
              )}

              {error && (
                <span className={styles.errorText}>{error}</span>
              )}
            </div>
          );
        })}

        <div className={styles.button}>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
