const Services = () => {
    return (
        <section id="services" style={styles.services}>
            <div style={styles.container}>
                <h2 style={styles.title}>Services</h2>

                <div style={styles.grid}>
                    <div className="service-card">
                        <h3>Web Development</h3>
                        <p>
                            Build fast, responsive, and modern websites tailored to your business
                            needs with clean and maintainable code.
                        </p>
                    </div>

                    <div className="service-card">
                        <h3>React Applications</h3>
                        <p>
                            Develop scalable single-page applications using React.js with
                            performance and usability in mind.
                        </p>
                    </div>

                    <div className="service-card">
                        <h3>WordPress Websites</h3>
                        <p>
                            Create professional WordPress and WooCommerce websites optimized
                            for speed, SEO, and easy content management.
                        </p>
                    </div>

                    <div className="service-card">
                        <h3>Website Optimization</h3>
                        <p>
                            Improve website speed, responsiveness, and SEO to deliver a better
                            user experience and higher conversions.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const styles = {
    services: {
        padding: '100px 5%',
        backgroundColor: '#FFFFFF',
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

export default Services;
