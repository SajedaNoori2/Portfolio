import React from 'react';
import TechBadge from './TechBadge';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
    return (
        <div className="project-card">
            {project.featured && (
                <div className="featured-badge">⭐ Featured</div>
            )}
            <div className="project-image">
                <img src={project.image} alt={project.name} />
            </div>
            <div className="project-content">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tech-stack">
                    {project.techStack.map((tech, index) => (
                        <TechBadge key={index} tech={tech} />
                    ))}
                </div>
                <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                    View Project →
                </a>
            </div>
        </div>
    );
};

export default ProjectCard;