import type { IExperienceCompany } from '../models';
import { faReact } from '@fortawesome/free-brands-svg-icons';
import {
  faServer,
  faCloud,
  faDatabase,
  faTools,
  faMobileScreenButton,
} from '@fortawesome/free-solid-svg-icons';

export const experiences: IExperienceCompany[] = [
  {
    id: 1,
    name: 'Ruway Tech',
    role: 'Senior Mobile Developer',
    period: '03/2025 - Actualidad',
    logo: '/images/logos/ruwaytech.png',
    summary: `
> Ruwaytech es una consultora de desarrollo de software peruana, especializada en la creación de soluciones digitales a medida para optimizar procesos en los sectores retail y corporativo a través de tecnología móvil y web.

* Desarrollé un sistema 'offline-first' en React Native con sincronización automática, asegurando continuidad operativa y eliminando la pérdida de datos.
* Diseñé un dashboard de ventas en React Native con vistas por rol, brindando acceso instantáneo a insights de rendimiento y agilizando la toma de decisiones.
* Implementé un sistema de validación por geolocalización para auditorías en React Native, aumentando la fiabilidad de los datos de campo en un 95%.
* Construí un motor de formularios dinámicos en React Native, permitiendo al equipo de operaciones desplegar nuevos checklists sin código y en minutos.
* Optimicé el manejo de estado con RTK Query en una app móvil, reduciendo los tiempos de carga en un 40% y garantizando la consistencia de datos.

**Stack tecnológico:** React Native, Typescript, Redux Toolkit, Styled Components, Gluestack UI, React Hook Form, Yup, Jest, React Testing Library, SQLite, Google Maps API.`,
    description:
      'Diseñé un dashboard de resultados de ventas, usando RTK Query para la obtencion de datos, brindando acceso instantáneo a insights de rendimiento y agilizando la toma de decisiones estratégicas de la gerencia.',
    socialLinks: {
      website: 'https://www.ruway.tech/',
      linkedin: 'https://www.linkedin.com/company/ruwaytech/',
    },
  },
  {
    id: 2,
    name: 'Zoluxiones LATAM',
    role: 'Senior Frontend Developer',
    period: '09/2024 - 03/2025',
    logo: '/images/logos/zoluxiones.png',
    summary: `
> Zoluxiones es una empresa peruana que ofrece consultoría y soluciones tecnológicas, outsourcing y gestión de proyectos; ayuda a empresas de diversos sectores a optimizar procesos y adoptar tecnologías innovadoras.

* Actualización de sistema de gestión de documentos, como contratos y registro de clientes, con ReactJS y TypeScript, mejorando la experiencia de más de 200 operarios.
* Mejora en la experiencia de más de 500 usuarios utilizando React y RTK Query, para mostrar interfaces y manejo de memoria caché.
* Depuración, optimización de pipelines y actualización de dependencias en microservicios realizados en Java, Jenkins y Docker logrando acortar el tiempo de despliegue.
* Utilización de Jest junto a React Testing Library (RTL) para el diseño de pruebas unitarias, logrando demostrar la construcción con estándares actuales de la industria.

**Stack tecnológico:** React, TypeScript, RTK Query, Redux, Storybook, Styled Components, Tailwind, Jenkins CI/CD, React Hook Form, Formik, Jest, React Testing Library, Yup, Docker.
    `,
    description:
      'Actualización de sistema de gestión de documentos, como contratos y registro de clientes, con React v15 a v18, asi como la migración de Javascript a Typescript, mejorando la experiencia de más de 200 operarios.',
    socialLinks: {
      website: 'https://zoluxiones.com/es/sobre-nosotros/',
      linkedin: 'https://www.linkedin.com/company/zoluxiones/',
    },
  },
  {
    id: 3,
    name: 'Baufest',
    role: 'Fullstack Developer',
    period: '02/2022 - 08/2024',
    logo: '/images/logos/baufest.png',
    summary: `
> Baufest es una empresa global de consultoría y desarrollo de software que atiende diversas industrias, incluyendo fintech, retail y telecomunicaciones, con un enfoque en calidad y metodologías ágiles.

* Desarrollo de formularios dinámicos, usando React Native y React Hook Form, entregando una experiencia de fluidez de datos a más de 1500 usuarios.
* Creación de microfrontends usando React y TypeScript, acelerando de manera significativa el despliegue de nuevos requerimientos en producción.
* Mejora en el tiempo de despliegue y optimización de consultas desarrollando endpoints y configurando pipelines de CI/CD con NestJS, Docker y GitLab.
* Automatización del despliegue de instancias EC2 en AWS mediante Docker y Terraform, reduciendo los tiempos de implementación de 30 a 10 minutos.

**Stack tecnológico:** React, JavaScript, TypeScript, Material UI, Formik, Yup, Redux, Redux Saga, React Query, Bitbucket, React Testing Library, Amazon Web Services, EC2, Terraform, Docker.
    `,
    description:
      'Desarrollo de microfrontends construidos con React y Typescript, utilizando el pluging de Module Federation en Webpack 5, acelerando de manera significativa el despliegue de nuevos requerimientos.',
    socialLinks: {
      linkedin: 'https://www.linkedin.com/company/baufest/',
      instagram: 'https://www.instagram.com/baufestglobal/',
      website: 'https://www.baufest.com/',
    },
  },
  {
    id: 4,
    name: 'Inka Labs',
    role: 'Frontend Developer',
    period: '02/2021 - 02/2022',
    logo: '/images/logos/inkalabs.png',
    summary: `
> Inka Labs es una empresa de desarrollo tecnológico enfocada en crear soluciones personalizadas para diversas industrias, incluyendo educación y servicios digitales, con enfoque en experiencia de usuario e innovación.

* Desarrollo de módulos para una plataforma universitaria en React y Material UI, mejorando la experiencia de más de 14,000 estudiantes.
* Integración de filtros dinámicos y búsquedas con React Query, agilizando el acceso a registros y reduciendo el tiempo a más de la mitad del tiempo registrado.
* Refactorización de componentes de React de JavaScript a TypeScript, reduciendo errores en producción y mejorando la mantenibilidad del código.
* Automatización de validaciones con Formik y Yup en formularios financieros, disminuyendo los errores de ingreso de datos de 1 cada 100 formularios a solo 1 cada 500.

**Stack tecnológico:** React, JavaScript, TypeScript, Styled Components, React Query, Redux Saga, Material UI, Jira, Bitbucket, React Testing Library, Jest.    
    `,
    description:
      'Desarrollé una funcionalidad clave de la plataforma: formularios dinámicos con datos de API, automatizando la validación de campos con Formik y Yup para asegurar la integridad de los datos ingresados.',
    socialLinks: {
      website: 'https://inka-labs.com/',
      linkedin: 'https://www.linkedin.com/company/inka-labs/',
    },
  },
  {
    id: 5,
    name: 'Istalla Startup',
    role: 'Semi Senior Mobile Developer',
    period: '02/2020 - 01/2021',
    logo: '/images/logos/istalla.png',
    summary: `
> Istalla es una startup peruana que ofrece una plataforma digital que permite la comunicación directa entre proveedores de abarrotes al por mayor, con consumidores finales, digitalizando el proceso de compra.

* Optimización del comportamiento de catálogos mediante FlatList, integración de filtros, búsquedas por nombre y categoría, mejorando la experiencia de usuario y reduciendo los tiempos de búsqueda.
* Diseño de módulo para repartidores, utilizando Formik y Yup para la validación de formularios y códigos de entrega, con el fin de reducir las incidencias por entregas incorrectas.
* Configuración del entorno de producción para Android, asegurando las API Keys mediante variables de entorno y ajustando build.gradle para la firma de la aplicación.
* Gestión del despliegue de la aplicación en la Google Play Store, desde la generación del Android App Bundle (AAB) hasta la publicación y administración de versiones.

**Stack tecnológico:** React Native, JavaScript, TypeScript, Styled Components, RTK Query, UIKItten, Formik, Yup, Expo, Clickup, Github, React Testing Library.    
    `,
    description:
      'Implementé el seguimiento de entregas en tiempo real con la API de Google Maps en Expo (React Native), mejorando la experiencia del usuario con una visibilidad constante y total sobre el estado de su pedido.',
    socialLinks: {
      facebook:
        'https://www.facebook.com/profile.php?viewas=100000686899395&id=100063797243753',
    },
  },
  {
    id: 6,
    name: 'Inkodevs',
    role: 'Fullstack Developer',
    period: '01/2019 - 01/2020',
    logo: '/images/logos/inkodevs.png',
    summary:
      'Desarrollé módulos para una plataforma universitaria en React para más de 14,000 estudiantes y refactoricé la base de código a TypeScript.',
    description:
      'Migré módulos de un sistema de matrículas de Angular 5 a ReactJs, modernizando el frontend y mejorando su rendimiento notablemente. Además, desarrollé APIs y CRUDs full stack en PHP para gestionar alumnos y cursos.',
    socialLinks: {
      facebook: 'https://www.facebook.com/',
    },
  },
  {
    id: 7,
    name: 'Smart Reasons',
    role: 'Fronend Developer',
    period: '01/2017 - 01/2019',
    logo: '/images/logos/smart-reasons.png',
    summary:
      'Desarrollé módulos para una plataforma universitaria en React para más de 14,000 estudiantes y refactoricé la base de código a TypeScript.',
    description:
      'Desarrollé desde cero módulos ERP con Angular 5, abarcando desde el diseño UI y wireframes hasta la implementación de lógica reactiva con observables y el uso de componentes de Angular Material.',
    socialLinks: {
      website: 'https://www.sreasons.com/',
      linkedin: 'https://www.linkedin.com/company/smart-reasons/',
    },
  },
];

export const skillCategories = [
  {
    icon: faReact,
    title: 'Frontend',
    technologies: [
      // Frameworks y Lenguajes
      'React',
      'Angular',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS',
      'Sass',
      'jQuery',
      // Manejo de Estado y Datos
      'React Query',
      'RTK Query',
      'Redux',
      'Redux Saga',
      // Librerías de UI y Estilos
      'Material UI',
      'Tailwind CSS',
      'Styled Components',
      'Bootstrap',
      'Chakra UI',
      'Gluestack UI',
      'UIKitten',
      // Pruebas (Testing)
      'Jest',
      'React Testing Library',
      'Mock Service Worker',
      // Herramientas de Build y Módulos
      'Webpack',
      'Rollup',
      'Module Federation',
    ],
  },
  {
    icon: faMobileScreenButton,
    title: 'Mobile',
    technologies: ['React Native', 'Expo', 'UIKitten', 'Gluestack UI'],
  },
  {
    icon: faServer,
    title: 'Backend',
    technologies: ['Node.js', 'NestJS', 'Express', 'PHP', 'TypeORM', 'Swagger'],
  },
  {
    icon: faCloud,
    title: 'Cloud & DevOps',
    technologies: [
      'Docker',
      'AWS',
      'EC2',
      'Terraform',
      'Jenkins',
      'Kubernetes',
      'GitLab CI/CD',
    ],
  },
  {
    icon: faDatabase,
    title: 'Bases de Datos',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL', 'SQLite'],
  },
  {
    icon: faTools,
    title: 'Herramientas y Metodologías',
    technologies: [
      'Git',
      'GitHub',
      'GitLab',
      'Bitbucket',
      'SCRUM',
      'Jira',
      'Trello',
      'ClickUp',
      'Figma',
      'Storybook',
      'Balsamiq',
      'Kibana',
      'Husky',
      'Conventional Commit',
    ],
  },
];

export const skillsData = [
  {
    category: 'Frontend',
    icon: faReact,
    subcategories: [
      {
        title: 'Lenguajes y Frameworks',
        technologies: [
          'React',
          'React Native',
          'Angular',
          'JavaScript',
          'TypeScript',
          'HTML5',
          'CSS',
          'Sass',
          'jQuery',
        ],
      },
      {
        title: 'Manejo de Estado y Datos',
        technologies: ['React Query', 'RTK Query', 'Redux', 'Redux Saga'],
      },
      {
        title: 'Librerías de UI y Estilos',
        technologies: [
          'Material UI',
          'Tailwind CSS',
          'Styled Components',
          'Bootstrap',
          'Chakra UI',
          'Gluestack UI',
          'UIKitten',
        ],
      },
      {
        title: 'Pruebas (Testing)',
        technologies: ['Jest', 'React Testing Library', 'Mock Service Worker'],
      },
      {
        title: 'Herramientas de Build y Arquitectura',
        technologies: ['Webpack', 'Rollup', 'Module Federation'],
      },
    ],
  },
  {
    category: 'Backend',
    icon: faServer,
    subcategories: [
      {
        title: 'Lenguajes y Frameworks',
        technologies: ['Node.js', 'NestJS', 'Express', 'Java', 'PHP'],
      },
      {
        title: 'Bases de Datos',
        technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL', 'SQLite'],
      },
      {
        title: 'APIs y ORMs',
        technologies: ['TypeORM', 'Swagger'],
      },
    ],
  },
  {
    category: 'Herramientas y DevOps',
    icon: faTools,
    subcategories: [
      {
        title: 'Control de Versiones y Gestión',
        technologies: [
          'Git',
          'GitHub',
          'GitLab',
          'Bitbucket',
          'Jira',
          'Trello',
          'ClickUp',
          'SCRUM',
        ],
      },
      {
        title: 'Contenedores y CI/CD',
        technologies: ['Docker', 'Jenkins', 'GitLab CI/CD', 'Kubernetes'],
      },
      {
        title: 'Cloud e Infraestructura',
        technologies: ['Amazon Web Services (AWS)', 'EC2', 'Terraform'],
      },
      {
        title: 'Diseño, Prototipado y Documentación',
        technologies: ['Figma', 'Storybook', 'Balsamiq'],
      },
      {
        title: 'Calidad y Linting',
        technologies: ['Husky', 'Conventional Commit', 'Kibana'],
      },
    ],
  },
];
