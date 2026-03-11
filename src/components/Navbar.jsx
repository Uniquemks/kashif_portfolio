import { useState, useEffect } from "react";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMenu = () => setOpen(false);

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className="navbar-container">
                <a href="#home" className="logo">Mohammad Kashif</a>
                
                <div className={`menu-overlay ${open ? "open" : ""}`} onClick={closeMenu}></div>

                <ul id="main-menu" className={`menu ${open ? "menu-open" : ""}`} aria-hidden={!open}>
                    <li><a onClick={closeMenu} href="#home">Home</a></li>
                    <li><a onClick={closeMenu} href="#about">About</a></li>
                    <li><a onClick={closeMenu} href="#skills">Skills</a></li>
                    <li><a onClick={closeMenu} href="#experience">Experience</a></li>
                    <li><a onClick={closeMenu} href="#projects">Projects</a></li>
                    <li><a onClick={closeMenu} href="#services">Services</a></li>
                    <li>
                        <a
                            onClick={closeMenu}
                            href="#contact"
                            className="contact-btn"
                        >
                            Contact
                        </a>
                    </li>
                    <button className="close-menu-btn" onClick={closeMenu} aria-label="Close menu">
                        &times;
                    </button>
                </ul>

                <button
                    className={`hamburger ${open ? "open" : ""}`}
                    onClick={() => setOpen(!open)}
                    aria-controls="main-menu"
                    aria-expanded={open}
                    aria-label={open ? "Close menu" : "Open menu"}
                >
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
