import './Experience.css';

const projects = [
  {
    number: '01', title: 'Sistema de Gestión Multiestablecimiento', type: 'Plataforma administrativa', image: 'Agrottech.jpg',
    description: 'Una única plataforma para operar distintos establecimientos comerciales con control y visibilidad centralizados.',
    features: ['Sucursales e inventario', 'Ventas y productos', 'Usuarios, roles y permisos'],
    technologies: ['NestJS', 'TypeORM', 'PostgreSQL', 'Next.js'],
  },
  {
    number: '02', title: 'API REST para Red Social', type: 'Backend · Proyecto personal', image: 'noctua.jpg',
    description: 'API inspirada en una red social tipo Twitter, diseñada para gestionar interacción entre usuarios de forma segura.',
    features: ['Gestión de usuarios', 'Publicaciones y relaciones', 'Persistencia con JPA/Hibernate'],
    technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'JPA'], repository: 'https://github.com/Maynor06/projectNoctua',
  },
  {
    number: '03', title: 'Radio App', type: 'Aplicación móvil', image: 'AppRadio.jpg',
    description: 'Aplicación para escuchar una transmisión de radio en vivo y seguir el contenido emitido en YouTube.',
    features: ['Radio en vivo', 'Transmisiones de YouTube', 'Notificaciones de nuevos directos'],
    technologies: ['React Native', 'YouTube API', 'Notificaciones', 'Mobile'],
  },
];

export const Experience = () => (
  <section className="portfolio-projects" id="Proyectos">
    <div className="projects-heading">
      <span className="section-kicker">Selección de trabajo</span>
      <h2>Proyectos destacados</h2>
      <p>Productos donde combino arquitectura, funcionalidad y una experiencia clara para el usuario.</p>
    </div>
    <div className="featured-projects-grid">
      {projects.map((project) => (
        <article className="featured-project" key={project.number}>
          <div className="project-visual">
            <img src={project.image} alt={`Vista previa de ${project.title}`} />
            <span className="project-number">{project.number}</span>
          </div>
          <div className="project-content">
            <p className="project-type">{project.type}</p>
            <h3>{project.title}</h3>
            <p className="project-copy">{project.description}</p>
            <ul className="project-features">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <div className="project-stack">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div>
            {project.repository && <a className="project-link" href={project.repository} target="_blank" rel="noreferrer">Ver repositorio <span aria-hidden="true">↗</span></a>}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
