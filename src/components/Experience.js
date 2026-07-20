function Experience() {

    const experiences = [

        {
            company: "PetaFuel GmbH",
            role: "Java Developer",
            duration: "Nov 2021 - May 2026",
            project: "Enterprise Fintech Platform",

            responsibilities: [

                "Designed and developed RESTful APIs using Java EE",

                "Implemented business logic using MVC architecture",

                "Optimized PostgreSQL queries to improve performance",

                "Developed frontend modules using Vue.js",

                "Collaborated with Agile teams and participated in code reviews"

            ],

            technologies: [
                "Java EE",
                "REST APIs",
                "PostgreSQL",
                "Vue.js",
                "Git"
            ]
        },

        {
            company: "Snaply GmbH",
            role: "Frontend Developer",
            duration: "Jan 2021 - Nov 2021",
            project: "E-commerce Platform",

            responsibilities: [

                "Developed responsive web applications using React",

                "Implemented UI enhancements using Vue.js",

                "Designed mobile-first layouts with Bootstrap",

                "Collaborated with backend developers in Agile teams"

            ],

            technologies: [
                "React",
                "Vue.js",
                "Bootstrap",
                "HTML",
                "CSS"
            ]
        },
        {
    company: "Tata Consultancy Services",
    role: "Software Engineer",
    duration: "Jul 2018 - Oct 2019",
    project: "Banking Application",

    responsibilities: [

        "Developed and maintained responsive web applications using React.js",

        "Built reusable UI components to improve application maintainability",

        "Designed mobile-first responsive layouts using Bootstrap",

        "Collaborated with backend developers and UI/UX designers",

        "Participated in Agile/Scrum ceremonies and code reviews"

    ],

    technologies: [
        "React",
        "JavaScript",
        "Bootstrap",
        "HTML",
        "CSS",
        "Git"
    ]
}

    ];

    return (
        <section className="experience" id="experience">

            <h2 className="section-title">
                Experience
            </h2>

            <div className="timeline">

    {experiences.map((exp, index) => (

        <div className="timeline-item" key={index}>

            <div className="timeline-dot"></div>

            <div className="timeline-content">

                <h3>{exp.role}</h3>

                <h4>{exp.company}</h4>

                <span className="duration">
                    {exp.duration}
                </span>

                <p className="project-name">
                    {exp.project}
                </p>

                <ul>

                    {exp.responsibilities.map((item, i) => (

                        <li key={i}>{item}</li>

                    ))}

                </ul>

                <div className="tech-stack">

                    {exp.technologies.map((tech, i) => (

                        <span className="tech-badge" key={i}>
                            {tech}
                        </span>

                    ))}

                </div>

            </div>

        </div>

    ))}

</div>

        </section>
    );

}

export default Experience;