import React, { useRef } from 'react';

import {useParallax} from '../../hooks/useParallax';
import {useTypingEffect} from '../../hooks/useTypingEffect';
import styles from './Hero.module.css';

const Hero: React.FC = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useParallax(parallaxRef, contentRef);

  const typingWords = ["Frontend Developer", "Mobile Developer", "UI Designer"];
  const typedText = useTypingEffect(typingWords, 100, 60, 2000);

  return (
    <div className={styles.parallaxSectionHero}>
      <section className={styles.hero} id="hero" ref={parallaxRef}>
        <div className={styles.maxWidth}>
          <div className="hero-content" ref={contentRef}>
            <div className={styles.message}>Hola, mi nombre es ...</div>
            <label className={styles.fullName}>Freddy Rodriguez</label>
            <div className={styles.services}>
              Y soy un <span className={styles.servicesDetails}>{typedText}</span></div>
            <a className={styles.heroButton} href="#contact">Contactame</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
