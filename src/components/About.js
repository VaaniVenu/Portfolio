import {
    FaJava,
    FaReact,
    FaDatabase
} from "react-icons/fa";

import {
    MdApi
} from "react-icons/md";

import {
    BsKanban
} from "react-icons/bs";

import {
    HiOutlineBriefcase
} from "react-icons/hi2";
function About() {
    const quickFacts = [
    {
        icon: <HiOutlineBriefcase />,
        title: "6+",
        text: "Years Experience"
    },
    {
        icon: <FaJava />,
        title: "Java",
        text: "Enterprise Development"
    },
    {
        icon: <FaReact />,
        title: "React",
        text: "Frontend Development"
    },
    {
        icon: <MdApi />,
        title: "REST",
        text: "API Design"
    },
    {
        icon: <FaDatabase />,
        title: "SQL",
        text: "PostgreSQL"
    },
    {
        icon: <BsKanban />,
        title: "Agile",
        text: "Scrum Methodology"
    }
];
    return (
        <section className="about" id="about">

            <h2 className="section-title">
                About Me
            </h2>

            <div className="about-container">

                <div className="about-text">

                    <p>
                        I am a Software Engineer with over 6 years of experience
                        developing enterprise applications using Java, Java EE,
                        REST APIs, PostgreSQL, React, and Vue.js.

                        I enjoy designing scalable backend systems,
                        optimizing application performance, and building
                        responsive user interfaces that provide a seamless
                        user experience.

                        Having worked in Germany on fintech and e-commerce
                        platforms, I have experience collaborating with
                        cross-functional Agile teams to deliver reliable,
                        high-quality software.
                    </p>

                </div>

                <div className="about-info">

                    {quickFacts.map((fact, index) => (

                        <div className="info-card" key={index}>

                            <div className="info-icon">
                                {fact.icon}
                            </div>

                            <h3>{fact.title}</h3>

                            <p>{fact.text}</p>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
}

export default About;