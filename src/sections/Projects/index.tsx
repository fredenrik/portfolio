import type { IExperienceCompany } from '../../models';
import { useRef, useState } from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { Swiper } from 'swiper/react';
import { SwiperSlide } from 'swiper/react';
import ProjectCard from '../../components/ui/ProjectCard';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import styles from './Projects.module.css';
import Modal from '../../components/ui/Modal';
import { experiences } from '../../constants';
import ReactMarkdown from 'react-markdown';

const Projects = () => {
  const [selectedProject, setSelectedProject] =
    useState<IExperienceCompany | null>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const { hasIntersected } = useIntersectionObserver(projectsRef, {
    threshold: 0.2,
  });

  const handleProjectClick = (experience: IExperienceCompany) => {
    setSelectedProject(experience);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section className={styles.teams} id='projects' ref={projectsRef}>
      <div className={styles.maxWidth}>
        <h2 className={styles.title}>Mi experiencia</h2>
        <div className={styles.carouselContainer}>
          <Swiper
            spaceBetween={20}
            loop={true}
            autoplay={{
              delay: 8000,
              pauseOnMouseEnter: true,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            navigation={true}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              600: {
                slidesPerView: 2,
                spaceBetween: 15,
              },
              1000: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            modules={[Pagination, Navigation, Autoplay]}
            className={styles.projectSwiper}
          >
            {experiences.map(experience => (
              <SwiperSlide
                key={experience.id}
                onClick={() => handleProjectClick(experience)}
                className={styles.projectSlide}
              >
                <ProjectCard
                  experience={experience}
                  isVisible={hasIntersected}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      <Modal isOpen={!!selectedProject} onClose={handleCloseModal}>
        {selectedProject && (
          <div className={styles.modalContent}>
            <h3>{selectedProject.name}</h3>
            <p className={styles.role}>{selectedProject.role}</p>
            <p className={styles.period}>{selectedProject.period}</p>
            <div className={styles.modalDescription}>
              <ReactMarkdown children={selectedProject.summary} />
            </div>
            {/* Add more details as needed */}
          </div>
        )}
      </Modal>
    </section>
  );
};

export default Projects;
