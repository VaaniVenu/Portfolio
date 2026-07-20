import profile from '../assets/images/profilePic.jpeg';
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight, FaDownload } from "react-icons/fa";
import resume from "../assets/resume/Vaani_CV.pdf";

function Hero() {
    return (

        <section className="hero">

    <div className="hero-text">

        <p className="intro-badge">Available for Opportunities</p>

        <p className="greeting">Hello, I'm</p>

        <h1>VAANI</h1>

        <h2 className="hero-role">
    Senior Java Developer
</h2>

<p className="hero-skills">
    Java EE | React | REST APIs | PostgreSQL
</p>

        <p className="hero-description">
            Passionate Software Engineer with 6+ years of experience building enterprise
    applications using Java, REST APIs, PostgreSQL and modern React frontends.
        </p>

        <div className="hero-buttons">

    <a
    href={resume}
    target="_blank"
    rel="noopener noreferrer"
    className="primary-btn"
>
    View Resume
</a>

<a
    href={resume}
    download
    className="resume-btn"
>
    <FaDownload />
    Download Resume
</a>

</div>

        {/* Social Icons go HERE */}
        <div className="social-icons">

            <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
                <FaGithub />
            </a>

            <a href="https://www.linkedin.com/in/vaani-venugopal/" target="_blank" rel="noreferrer">
                <FaLinkedin />
            </a>

            <a href="venugopal.vaani@gmail.com">
                <FaEnvelope />
            </a>

        </div>

    </div>

    <div className="hero-image">
        <img src={profile} alt="Vaani" />
    </div>

</section>

    );
}

export default Hero;