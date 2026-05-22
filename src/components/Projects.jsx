import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '8rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2
          className="reveal"
          style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: 'clamp(2rem,5vw,3.5rem)',
            fontWeight: 300,
            color: 'var(--cream)',
          }}
        >
          Projects
        </h2>
        <p
          className="reveal"
          style={{ color: 'var(--rose)', marginTop: '0.5rem', fontSize: '0.85rem', letterSpacing: '0.15em' }}
        >
          SELECTED WORK
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {projects.map((project, i) => (
          <div
            key={project.id}
            className="reveal"
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
