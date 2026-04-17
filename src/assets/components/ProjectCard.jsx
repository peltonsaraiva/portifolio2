import React from 'react';

function ProjectCard({ title, description, imageUrl, techStack = [], liveUrl, githubUrl }) {
  return (
    <div className="project-card fade-up">
      <div className="project-image">
        <img src={imageUrl} alt={title} />
      </div>
      <div className="project-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tech-stack">
          {techStack.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
        <div className="project-links">
          {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>}
          {githubUrl && <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;