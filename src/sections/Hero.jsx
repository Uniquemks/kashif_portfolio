const Hero = () => {
    return (
        <section id="home" style={styles.hero}>
            <video
                autoPlay
                loop
                muted
                playsInline
                style={styles.videoBackground}
            >
                {/* Add your own video named "hero-bg.mp4" to the public folder */}
                <source src="/hero-bg.mp4" type="video/mp4" />
                {/* Fallback to an external tech video if local file is missing */}
                <source src="https://cdn.pixabay.com/video/2021/08/04/83818-584742491_tiny.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div style={styles.overlay}></div>
            <div style={styles.content}>
                <h1 style={styles.heading}>
                    Full Stack Web Developer
                </h1>

                <p style={styles.subheading}>
                    Building modern, scalable web applications with React, Node.js, and WordPress.
                </p>

                <div style={styles.buttons}>
                    <a href="#projects" className="btn btn-primary">View Projects</a>
                    <a href="#contact" className="btn btn-secondary">Contact Me</a>
                </div>
            </div>
        </section>
    );
};

const styles = {
    hero: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative', /* Required for absolute positioning of video and overlay */
        padding: '0 5%',
        textAlign: 'center',
        overflow: 'hidden', /* Ensure video doesn't bleed out */
        backgroundColor: '#0F172A', /* Fallback dark background */
    },
    videoBackground: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover', /* Ensures the video covers the entire container responsively */
        zIndex: 0,
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(15, 23, 42, 0.7)', /* Dark semi-transparent overlay */
        zIndex: 1,
    },
    content: {
        maxWidth: '800px',
        position: 'relative', /* Ensures content sits above the overlay */
        zIndex: 2,
    },
    heading: {
        fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', /* Responsive font size */
        fontWeight: '800',
        lineHeight: '1.2',
        marginBottom: '1.5rem',
        color: '#FFFFFF', /* White text for contrast against dark overlay */
        letterSpacing: '-0.03em',
        textShadow: '0 2px 10px rgba(0,0,0,0.3)', /* Subtle text shadow for pop */
    },
    subheading: {
        fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
        marginBottom: '2.5rem',
        lineHeight: '1.8',
        color: '#E2E8F0', /* Light gray text for subheading */
        maxWidth: '600px',
        marginLeft: 'auto',
        marginRight: 'auto',
        textShadow: '0 1px 5px rgba(0,0,0,0.3)',
    },
    buttons: {
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center',
        flexWrap: 'wrap',
    },
};

export default Hero;
