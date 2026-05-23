import React from 'react';
import ProjectCard from './ProjectCard';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            id: 1,
            name: "Portfolio Website",
            image: "#",
            description: "Personal portfolio website showcasing projects and skills.",
            link: "#",
            techStack: ["React", "Node.js", "MongoDB", "Stripe"],
            featured: true
        },
        {
            id: 2,
            name: "Library Management App",
            image: "#",
            description: "A productivity app for managing books and library resources.",
            link: "#",
            techStack: ["Python"],
            featured: false
        },
        {
            id: 3,
            name: "Arj Resturant Website",
            image: "#",
            description: "A modern website for a local restaurant with online ordering capabilities.",
            link: "#",
            techStack: ["React", "JavaScript", "HTML", "CSS"],
            featured: true
        }
    ];

    return (
        <section className="projects-section" id="projects">
            <div className="container">
                <h2 className="section-title">My Projects</h2>
                <div className="projects-grid">
                    {projects.map(project => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;