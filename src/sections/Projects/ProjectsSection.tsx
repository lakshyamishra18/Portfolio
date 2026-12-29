import React from 'react';
import { SectionHeading } from '../../components/SectionHeading';
import { PROJECTS } from '../../data/portfolioData';
import { ProjectCard } from './ProjectCard';
// Styles: ./ProjectsSection.css (loaded in <head> via src/styles/app.css)

export const ProjectsSection: React.FC = () => (
  <section id="projects" className="section projects" aria-labelledby="projects-title">
    <div className="container">
      <div className="section-intro">
        <div>
          <SectionHeading id="projects-title" text="Projects" />
        </div>
        <p className="section-note">
          Things I’ve designed and built from scratch—starting with this website.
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
