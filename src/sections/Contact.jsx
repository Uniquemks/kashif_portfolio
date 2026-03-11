const Contact = () => {
    return (
        <section id="contact" style={styles.contact}>
            <div style={styles.container}>
                <div className="contact-wrapper">
                    <div className="contact-content">
                        <h2 style={styles.title}>Let's Connect</h2>

                        <p style={styles.text}>
                            Interested in working together or have a project in mind?
                            Feel free to reach out. I’m always open to discussing new opportunities.
                        </p>

                        <div className="contact-info">
                            <span><strong>Email:</strong> kashifarsh58@gmail.com</span>
                            <span><strong>Phone:</strong> +91 7004040647</span>
                        </div>

                        <a
                            href="mailto:kashifarsh58@gmail.com"
                            className="btn btn-primary"
                        >
                            Send Email
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

const styles = {
    contact: {
        padding: '100px 5%',
        backgroundColor: '#FFFFFF', /* Changed from dark to light to let the card pop */
    },
    container: {
        maxWidth: '900px',
        margin: '0 auto',
    },
    title: {
        fontSize: 'clamp(2rem, 4vw, 2.5rem)',
        marginBottom: '1rem',
        color: '#FFFFFF',
    },
    text: {
        fontSize: '1.1rem',
        marginBottom: '2rem',
        lineHeight: '1.7',
        color: '#CBD5E1',
    },
};

export default Contact;
