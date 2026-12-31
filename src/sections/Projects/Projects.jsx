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
          A shared ride to the mandi and a space of my own on the web.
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
