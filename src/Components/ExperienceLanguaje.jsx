import { useState } from "react";
import { Git, Net, Next, PostgreSQL, React, SqlServer, Vb } from "./iconos/icons";
import './ExperienceLanguaje.css';

const experiences = [
  {
    period: 'Septiembre 2026 — Actualidad', role: 'Desarrollador .NET', company: 'Digital Gekko', current: true,
    summary: 'Desarrollo backend enfocado en integraciones, lógica de negocio y calidad del software.',
    technologies: [{ label: '.NET', icon: <Net /> }, { label: 'C#', icon: <b>C#</b> }, { label: 'Oracle DB', icon: <b>ORCL</b> }, { label: 'APIs REST', icon: <b>API</b> }, { label: 'Git', icon: <Git /> }],
    responsibilities: ['Desarrollo funcionalidades backend con C# y .NET.', 'Valido integraciones con APIs de terceros y el procesamiento esperado de sus respuestas.', 'Compruebo requerimientos funcionales y realizo pruebas unitarias de lógica de negocio.'],
  },
  {
    period: 'Marzo 2025 — Septiembre 2026', role: 'Analista Desarrollador Full Stack', company: 'Guatemala Digital',
    summary: 'Desarrollo y mantenimiento de plataformas e-commerce para Centroamérica.',
    technologies: [{ label: 'React', icon: <React /> }, { label: 'Next.js', icon: <Next /> }, { label: '.NET', icon: <Net /> }, { label: 'SQL Server', icon: <SqlServer /> }, { label: 'PostgreSQL', icon: <PostgreSQL /> }, { label: 'VB.NET', icon: <Vb /> }],
    responsibilities: ['Construí interfaces e-commerce dinámicas con React, Next.js y TypeScript.', 'Integré APIs REST e implementé flujos de ventas, membresías y promociones.', 'Optimicé consultas SQL y lógica cliente para mejorar rendimiento y experiencia de usuario.'],
  },
];

const ExperienceLanguaje = () => {
  const [expanded, setExpanded] = useState(null);
  return <section className="experience-section" id="experiencia">
    <div className="section-heading experience-heading"><span className="section-kicker">Trayectoria profesional</span><h2 className="titleSection">Experiencia</h2><p>Experiencias enfocadas en producto, calidad técnica y soluciones que generan impacto.</p></div>
    <div className="experience-rail">
      {experiences.map((experience, index) => <article className="experience-row" key={experience.company}>
        <aside className="experience-tech"><p>Stack tecnológico</p><div className="technology-list">{experience.technologies.map((technology) => <span className="technology-chip" key={technology.label}>{technology.icon}{technology.label}</span>)}</div></aside>
        <div className="experience-node" aria-hidden="true"><span>{String(index + 1).padStart(2, '0')}</span></div>
        <div className={`experience-card ${expanded === index ? 'is-expanded' : ''}`}>
          <div className="experience-card-main"><div className="experience-card-top"><p className="experience-period">{experience.period}</p>{experience.current && <span className="current-badge">Actual</span>}</div><h3>{experience.company}</h3><p className="experience-role">{experience.role}</p><p className="experience-summary">{experience.summary}</p><button type="button" className="details-button" onClick={() => setExpanded(expanded === index ? null : index)}>{expanded === index ? 'Ver menos' : 'Ver más'}</button></div>
          <div className="experience-more"><ul>{experience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul></div>
        </div>
      </article>)}
    </div>
    <a className="cv-button" href="https://drive.google.com/file/d/1LN2Pmif1JJ7ElevKiqlYWxw5FunWBmTZ/view?usp=sharing" target="_blank" rel="noreferrer">Descargar CV</a>
  </section>;
};

export default ExperienceLanguaje;
