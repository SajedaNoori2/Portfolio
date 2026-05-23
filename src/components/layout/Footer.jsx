import React from 'react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    const socialLinks = [
        { name: "GitHub", url: "#", icon: "🐙" },
        { name: "LinkedIn", url:"#", icon: "🔗" },
        { name: "Email", url: "#", icon: "📧" }
    ];

    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-content">
                    <div className="social-links">
                        {socialLinks.map((link, index) => (
                            <a 
                                key={index}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-link"
                            >
                                <span className="social-icon">{link.icon}</span>
                                {link.name}
                            </a>
                        ))}
                    </div>
                    <div className="copyright">
                        © {currentYear} Sajda Noori. All Rights Reserved.
                    </div>
                    <div className="footer-quote">
                        <p>✨ Dreaming to become an AI engineer ✨</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;