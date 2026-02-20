// src/pages/Project.jsx
import React from 'react';
import { projects } from '../data/Project';
import ProjectCard from '../components/ProjectCard';

const ProjectPage = () => {
  return (
    <div className="projects-page">
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectPage;