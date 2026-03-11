import React, { useState } from 'react';

const projectsData = [
    {
        id: 1,
        title: 'ASZ GLOBAL TRADING',
        description: 'Developed a global trading platform for international export and import operations, built with HTML, CSS, and JavaScript to ensure a responsive and efficient user experience.',
        tech: ['HTML/CSS', 'JavaScript', 'SEO'],
        liveLink: 'https://www.aszglobaltrading.ae/',
    },
    {
        id: 2,
        title: 'Capitalist Health',
        description: 'Developed a responsive WordPress-based health and wellness platform with custom UI, newsletter integration, SEO optimization, and performance improvements.',
        tech: ['WordPress', 'HTML/CSS', 'JavaScript'],
        liveLink: 'https://capitalisthealth.com/',
    },
    {
        id: 3,
        title: 'SmartControlKW',
        description: 'Built a corporate website for a Kuwait-based automation company featuring custom themes, animations, multilingual readiness, and SEO optimization.',
        tech: ['WordPress', 'JavaScript', 'SEO'],
        liveLink: 'https://www.smartcontrolkw.com/',
    },
    {
        id: 4,
        title: 'JustPills Pharmacy App',
        description: 'Created a full-stack pharmacy application with authentication, API integration, and secure data handling.',
        tech: ['React.js', 'Node.js', 'REST APIs'],
        liveLink: null,
    },
    {
        id: 5,
        title: 'SK Healthcare',
        description: 'Designed a healthcare website with appointment booking functionality and optimized frontend performance.',
        tech: ['WordPress', 'HTML', 'CSS'],
        liveLink: 'https://sk-healthcare.com/',
    },
    {
        id: 6,
        title: 'OneIndia Pest Control',
        description: 'Developed a business website focused on speed, SEO, and plugin integrations.',
        tech: ['WordPress', 'Performance'],
        liveLink: 'https://www.oneindiapestcontrol.com/',
    },
];

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null);

    React.useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedProject]);

    const openModal = (project) => {
        setSelectedProject(project);
    };

    const closeModal = () => {
        setSelectedProject(null);
    };

    return (
        <section id="projects" style={styles.projects}>
            <div style={styles.container}>
                <h2 style={styles.title}>Projects</h2>

                <div style={styles.grid}>
                    {projectsData.map((project) => (
                        <div key={project.id} className="project-card">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>

                            <div className="tech-stack">
                                {project.tech.map((tech, index) => (
                                    <span key={index} className="tech-tag">{tech}</span>
                                ))}
                            </div>

                            <div className="project-links">
                                {project.liveLink ? (
                                    <a
                                        href={project.liveLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary btn-sm"
                                    >
                                        Live Project
                                    </a>
                                ) : (
                                    <span className="btn btn-primary btn-sm" style={{ opacity: 0.6, cursor: 'not-allowed' }}>
                                        Live Project
                                    </span>
                                )}
                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => openModal(project)}
                                >
                                    Demo
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedProject && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal-btn" onClick={closeModal}>&times;</button>

                        <div className="modal-header">
                            <h3>{selectedProject.title} - Gallery</h3>
                            <p style={{ margin: 0, color: '#64748B' }}>Project Showcase</p>
                        </div>

                        <div className="modal-body">
                            <div className="placeholder-gallery">
                                <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem' }}>🖼️</span>
                                <p>Project gallery and video demo coming soon.</p>
                            </div>
                            <p style={{ fontSize: '0.9rem' }}>
                                I'm currently compiling the visual assets for <strong>{selectedProject.title}</strong>.
                                Please check the <a href={selectedProject.liveLink} target="_blank" rel="noopener noreferrer" style={{ color: '#2563EB', fontWeight: 'bold' }}>Live Link</a> to see it in action!
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

const styles = {
    projects: {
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
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2rem',
    },
};

export default Projects;
