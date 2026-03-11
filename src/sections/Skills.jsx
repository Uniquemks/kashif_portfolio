const Skills = () => {
    return (
        <section id="skills" style={styles.skills}>
            <div style={styles.container}>
                <h2 style={styles.title}>Skills</h2>

                <div style={styles.grid}>
                    <div className="skill-card">
                        <h3>Frontend</h3>
                        <ul>
                            <li>HTML5 & CSS3</li>
                            <li>JavaScript (ES6+)</li>
                            <li>React.js & Redux</li>
                            <li>Tailwind CSS</li>
                            <li>Bootstrap</li>
                        </ul>
                    </div>

                    <div className="skill-card">
                        <h3>Backend</h3>
                        <ul>
                            <li>Node.js & Express</li>
                            <li>Python Basics</li>
                            <li>MySQL & MongoDB</li>
                            <li>RESTful APIs</li>
                        </ul>
                    </div>

                    <div className="skill-card">
                        <h3>CMS & Tools</h3>
                        <ul>
                            <li>WordPress Development</li>
                            <li>WooCommerce</li>
                            <li>Git & GitHub</li>
                            <li>Figma</li>
                        </ul>
                    </div>

                    <div className="skill-card">
                        <h3>Core Competencies</h3>
                        <ul>
                            <li>Responsive Design</li>
                            <li>Performance Optimization</li>
                            <li>SEO Best Practices</li>
                            <li>JWT Authentication</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

const styles = {
    skills: {
        padding: '100px 5%',
        backgroundColor: '#F8FAFC',
    },
    container: {
        maxWidth: '1100px',
        margin: '0 auto',
    },
    title: {
        fontSize: 'clamp(2rem, 4vw, 2.5rem)',
        marginBottom: '3rem',
        color: '#0F172A',
        fontWeight: '700',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
    },
};

export default Skills;
