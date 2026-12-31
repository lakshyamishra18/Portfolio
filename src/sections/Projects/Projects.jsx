import { SectionHeading } from '../../components/SectionHeading.jsx';
import { PROJECTS } from './projects.js';
import { ProjectCard } from './ProjectCard.jsx';

export const Projects = () => (
  <section id="projects" className="section projects" aria-labelledby="projects-title">
    <div className="container">
      <div className="section-intro">
        <div>
          <SectionHeading id="projects-title" text="Projects" />
        </div>
        <p className="section-note">
          What I’m building, the problems behind each project, and what I’ve learned along the way.
        </p>
      </div>

      <div className="project-list project-3d-stage">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  </section>
);
