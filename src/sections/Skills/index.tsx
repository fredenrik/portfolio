// import React, { useRef } from 'react';
// import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
// import SkillBar from '../../components/ui/SkillBar';
import styles from './Skills.module.css';
import { skillsData } from '../../constants';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';

const Skills: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // 4. Crea una función para cambiar el estado al hacer clic
  const handleToggle = (index: number) => {
    // Si se hace clic en el mismo que ya está abierto, se cierra. Si no, se abre el nuevo.
    setOpenIndex(openIndex === index ? null : index);
  };

  // const skillsRef = useRef<HTMLDivElement>(null);
  // const { hasIntersected } = useIntersectionObserver(skillsRef, {
  //   threshold: 0.3,
  // });

  // const skillsData = [
  //   { skill: 'HTML', percentage: 90, className: 'html' },
  //   { skill: 'CSS', percentage: 60, className: 'css' },
  //   { skill: 'JavaScript', percentage: 80, className: 'js' },
  //   { skill: 'PHP', percentage: 50, className: 'php' },
  //   { skill: 'MySQL', percentage: 70, className: 'mysql' },
  // ];

  return (
    <section className={styles.skills} id='skills'>
      <div className={styles.maxWidth}>
        <h2 className={styles.title}>Mis habilidades</h2>
        {/*<div className={styles.skillsContent}>*/}
        {/*  <div className={`${styles.skillsContentColumn} ${styles.skillsContentLeft}`}>*/}
        {/*    <div className={styles.skillsContentLeftTitle}>My creative skills & experiences.</div>*/}
        {/*    <p className={styles.skillsContentLeftSummary}>*/}
        {/*      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Adipisci deleniti est nihil*/}
        {/*      quibusdam temporibus? Ad assumenda cum distinctio doloremque ducimus eos et, fugiat*/}
        {/*      maiores possimus quia, suscipit velit veniam vero.*/}
        {/*    </p>*/}
        {/*    <a className={styles.skillsContentLeftLink} href="#contact">Read more</a>*/}
        {/*  </div>*/}
        {/*  <div className={styles.skillsContentColumn} ref={skillsRef}>*/}
        {/*    {skillsData.map((skillItem, index) => (*/}
        {/*      <SkillBar*/}
        {/*        key={index}*/}
        {/*        skill={skillItem.skill}*/}
        {/*        percentage={skillItem.percentage}*/}
        {/*        className={skillItem.className}*/}
        {/*        isVisible={hasIntersected}*/}
        {/*      />*/}
        {/*    ))}*/}
        {/*  </div>*/}
        {/*</div>*/}
        <div className={styles.skillsContainer}>
          {skillsData.map((mainCategory, index) => (
            <div key={index} className={styles.mainCategory}>
              {/* 5. El h3 ahora funciona como el botón del acordeón */}
              <h3
                className={styles.mainCategoryTitle}
                onClick={() => handleToggle(index)}
              >
                <div className={styles.titleContent}>
                  <FontAwesomeIcon
                    icon={mainCategory.icon}
                    className={styles.categoryIcon}
                  />
                  {mainCategory.category}
                </div>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`${styles.accordionIcon} ${openIndex === index ? styles.active : ''}`}
                />
              </h3>

              {/* 6. El contenido solo se muestra si el índice coincide con el estado abierto */}
              <div
                className={`${styles.accordionContent} ${openIndex === index ? styles.active : ''}`}
              >
                {mainCategory.subcategories.map((subCategory, subIndex) => (
                  <div key={subIndex} className={styles.subCategory}>
                    <h4 className={styles.subCategoryTitle}>
                      {subCategory.title}
                    </h4>
                    <div className={styles.technologiesList}>
                      {subCategory.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className={styles.technologyTag}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
