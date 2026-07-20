import {
    FaJava,
    FaReact,
    FaGitAlt,
    FaHtml5,
    FaCss3Alt,
    FaDatabase,
    FaLaptopCode
} from "react-icons/fa";

import {
    SiVuedotjs,
    SiPostman,
    SiBootstrap,
    SiGrafana,
    SiKibana
} from "react-icons/si";

import { MdApi } from "react-icons/md";

function Skills() {

    const skillCategories = [

        {
            title: "Backend",

            skills: [
                { icon: <FaJava />, name: "Java" },
                { icon: <FaJava />, name: "Java EE" },
                { icon: <MdApi />, name: "REST APIs" },
                { icon: <FaDatabase />, name: "PostgreSQL" }
            ]
        },

        {
            title: "Frontend",

            skills: [
                { icon: <FaReact />, name: "React" },
                { icon: <SiVuedotjs />, name: "Vue.js" },
                { icon: "💻", name: "Struts" },
                { icon: <FaHtml5 />, name: "HTML" },
                { icon: <FaCss3Alt />, name: "CSS" },
                { icon: <SiBootstrap />, name: "Bootstrap" }
            ]
        },

        {
            title: "Tools",

            skills: [
                { icon: <FaGitAlt />, name: "Git" },
                { icon: <FaLaptopCode />, name: "IntelliJ IDEA" },
                { icon: <SiPostman />, name: "Postman" },
                { icon: <SiKibana />, name: "Kibana" }
            ]
        },

        {
            title: "Practices",

            skills: [
                { icon: "⚡", name: "Agile" },
                { icon: "✔", name: "Scrum" },
                { icon: "💻", name: "MVC" },
                { icon: "🔍", name: "Code Reviews" }
            ]
        }

    ];

    return (

        <section className="skills" id="skills">

            <h2 className="section-title">
                Technical Skills
            </h2>

            <div className="skills-container">

                {skillCategories.map((category) => (

                    <div className="skill-category" key={category.title}>

                        <h3>{category.title}</h3>

                        <div className="skill-list">

                            {category.skills.map((skill) => (

                                <div className="skill-card" key={skill.name}>

                                    <div className="skill-icon">
                                        {skill.icon}
                                    </div>

                                    <span>{skill.name}</span>

                                </div>

                            ))}

                        </div>

                    </div>

                ))}

            </div>

        </section>

    );

}

export default Skills;