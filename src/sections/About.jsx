const About = () => {
    return (
        <section id="about" style={styles.about}>
            <div style={styles.container}>
                <h2 style={styles.title}>About Me</h2>

                <div style={styles.content}>
                    <p style={styles.text}>
                        I am a Full Stack Web Developer with over 2+ years of experience in building
                        responsive and scalable web applications. I specialize in developing modern
                        frontend interfaces using React.js and creating reliable backend systems with
                        Node.js and APIs.
                    </p>

                    <p style={styles.text}>
                        I have worked on healthcare, corporate, and business websites, delivering
                        solutions focused on performance, usability, and clean code. I also have
                        strong experience with WordPress and WooCommerce for business-ready websites.
                    </p>
                </div>
            </div>
        </section>
    );
};

const styles = {
    about: {
        padding: '100px 5%',
        backgroundColor: '#FFFFFF',
    },
    container: {
        maxWidth: '900px',
        margin: '0 auto',
    },
    title: {
        fontSize: 'clamp(2rem, 4vw, 2.5rem)',
        marginBottom: '2rem',
        color: '#0F172A',
        fontWeight: '700',
        position: 'relative',
        display: 'inline-block',
    },
    content: {
        borderLeft: '4px solid #3B82F6',
        paddingLeft: '2rem',
    },
    text: {
        fontSize: '1.1rem',
        lineHeight: '1.8',
        marginBottom: '1.5rem',
        color: '#334155',
        maxWidth: '70ch', /* Optimal reading length */
    },
};

export default About;
