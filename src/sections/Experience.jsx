const Experience = () => {
    return (
        <section id="experience" style={styles.experience}>
            <div style={styles.container}>
                <h2 style={styles.title}>Experience</h2>

                <div className="experience-item">
                    <h3>Web Developer – ZMR Tech Solutions</h3>
                    <span className="job-date">Aug 2024 – Present</span>
                    <ul>
                        <li>Developed responsive full-stack web applications using React.js, Node.js, HTML, CSS, and JavaScript.</li>
                        <li>Collaborated with clients to gather requirements and deliver customized technical solutions.</li>
                        <li>Managed the complete development lifecycle including planning, development, testing, deployment, and support.</li>
                        <li>Focused on performance optimization, mobile-first design, and cross-browser compatibility.</li>
                    </ul>
                </div>

                <div className="experience-item">
                    <h3>Web Developer – Gaura Softwares</h3>
                    <span className="job-date">May 2023 – Jul 2024</span>
                    <ul>
                        <li>Built responsive websites and web applications using React.js, Node.js, HTML, CSS, and JavaScript.</li>
                        <li>Implemented API integrations, JWT-based authentication, and database connectivity.</li>
                        <li>Optimized applications for speed, SEO, and device compatibility across multiple projects.</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

const styles = {
    experience: {
        padding: '100px 5%',
        backgroundColor: '#FFFFFF',
    },
    container: {
        maxWidth: '900px',
        margin: '0 auto',
    },
    title: {
        fontSize: 'clamp(2rem, 4vw, 2.5rem)',
        marginBottom: '3rem',
        color: '#0F172A',
        fontWeight: '700',
        paddingLeft: '2rem', /* Align with timeline content */
    },
};

export default Experience;
