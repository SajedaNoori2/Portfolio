import React, { useState } from 'react';
import './About.css';

const About = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    
    const shortBio = "I'm a passionate developer who loves creating beautiful web applications.";
    
    const fullBio = "I'm a passionate developer who loves creating beautiful web applications. I learn React and modern JavaScript frameworks. I'm constantly learning new technologies and best practices to improve my skills and deliver better results.";

    const hobbies = [
        { name: "Coding" },
        { name: "Reading Books" },
        { name: "Gaming" },
        { name: "Traveling" },
        { name: "Playing Game" },
        { name: "Working Out" }
    ];

    const goals = [
        "Master full-stack development",
        "Contribute to open source projects",
        "Learn AI and Machine Learning",
        "Become an AI engineer",
        "Teach coding to beginners"
    ];

    return (
        <section className="about-section" id="about">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p>{isExpanded ? fullBio : shortBio}</p>
                        <button 
                            className="read-more-btn"
                            onClick={() => setIsExpanded(!isExpanded)}
                        >
                            {isExpanded ? 'Show Less ↑' : 'Read More ↓'}
                        </button>
                    </div>
                    
                    <div className="about-details">
                        <div className="hobbies">
                            <h3>🎯 Hobbies & Interests</h3>
                            <ul className="hobbies-list">
                                {hobbies.map((hobby, index) => (
                                    <li key={index}>
                                        <span className="hobby-emoji">{hobby.emoji}</span>
                                        {hobby.name}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="goals">
                            <h3>⭐ Goals for the Future</h3>
                            <ul className="goals-list">
                                {goals.map((goal, index) => (
                                    <li key={index}>{goal}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;