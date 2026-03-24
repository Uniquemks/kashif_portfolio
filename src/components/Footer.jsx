import React from 'react';

const Footer = () => {
    return (
        <footer className="footer" id="footer">
            <div className="footer-container">
                <div className="footer-section brand">
                    <h3 className="footer-logo">Mohammad Kashif</h3>
                    <p className="footer-tagline">
                        Building digital experiences with passion and precision.
                    </p>
                </div>

                <div className="footer-section links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>

                <div className="footer-section social">
                    <h4>Connect</h4>
                    <div className="social-icons">
                        <a href="https://github.com/Uniquemks" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/mohammad-kashif-41819a260/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            LinkedIn
                        </a>
                        <a href="mailto:your.email@example.com" aria-label="Email">
                            Email
                        </a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Mohammad Kashif. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;