import React, { useState } from 'react';
import './Header.css';

const Header = ({ name, welcomeMessage }) => {
    const quotes = [
        "No pain, no gain.",
        "First, solve the problem. Then, write the code.",
        "Simplicity is efficiency."
    ];

    const [currentQuote] = useState(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        return quotes[randomIndex];
    });

    return (
        <header className="header" id="home">
            <div className="container">
                <div className="header-content">
                    <h1 className="animate-title">Hello, I'm <span className="highlight">{name}</span></h1>
                    <p className="welcome-message">{welcomeMessage}</p>
                    <div className="quote-box">
                        <p className="quote">💭 {currentQuote}</p>
                    </div>
                    <div className="header-buttons">
                        <a href="#projects" className="btn btn-primary">View Projects</a>
                        <a href="#contact" className="btn btn-secondary">Contact Me</a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;