import {
    FaEnvelope,
    FaLinkedin,
    FaGithub,
    FaMapMarkerAlt
} from "react-icons/fa";

function Contact() {

    return (

        <section className="contact" id="contact">

            <h2 className="section-title">
                Let's Connect
            </h2>

            <p className="contact-description">

                I'm always open to discussing new opportunities,
                collaborating on exciting projects, or simply
                connecting with fellow developers.

            </p>

            <div className="contact-container">

                <a
                    href="mailto:venugopal.vaani@gmail.com"
                    className="contact-card"
                >
                    <FaEnvelope />
                    <span>Email</span>
                </a>

                <a
                    href="https://www.linkedin.com/in/vaani-venugopal/"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-card"
                >
                    <FaLinkedin />
                    <span>LinkedIn</span>
                </a>

                <a
                    href="https://github.com/your-github"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-card"
                >
                    <FaGithub />
                    <span>GitHub</span>
                </a>

                <div className="contact-card">
                    <FaMapMarkerAlt />
                    <span>Bangalore, India</span>
                </div>

            </div>

        </section>

    );

}

export default Contact;