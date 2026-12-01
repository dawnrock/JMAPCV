import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Skills = () => {
    const { t } = useTranslation();
    // Technology URL mappings
    const techUrls = {
        // Frontend
        "Angular 13+": "https://angular.io/",
        "React": "https://react.dev/",
        "JavaScript (ES6+)": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        "HTML5/CSS3": "https://developer.mozilla.org/en-US/docs/Web/HTML",
        "jQuery": "https://jquery.com/",
        "Thymeleaf": "https://www.thymeleaf.org/",
        "HTMX": "https://htmx.org/",
        "Bootstrap": "https://getbootstrap.com/",
        // Backend
        ".NET Core / C#": "https://dotnet.microsoft.com/",
        "Java 21": "https://dev.java/",
        "Spring Boot": "https://spring.io/projects/spring-boot",
        "Spring Security / JWT": "https://spring.io/projects/spring-security",
        "Spring Data JPA": "https://spring.io/projects/spring-data-jpa",
        "JUnit 5": "https://junit.org/junit5/",
        "ArchUnit": "https://www.archunit.org/",
        "PostgreSQL": "https://www.postgresql.org/",
        "Flyway": "https://www.red-gate.com/products/flyway/",
        "Entity Framework": "https://learn.microsoft.com/ef/",
        "LINQ": "https://learn.microsoft.com/dotnet/csharp/linq/",
        "DDD": "https://martinfowler.com/bliki/DomainDrivenDesign.html",
        "xUnit": "https://xunit.net/",
        "Moq": "https://github.com/devlooped/moq",
        "SQL Server": "https://www.microsoft.com/en-us/sql-server",
        "MySQL": "https://www.mysql.com/",
        "Intersystems IRIS": "https://www.intersystems.com/products/intersystems-iris/",
        // Tools & Cloud
        "Git / GitLab": "https://about.gitlab.com/",
        "Azure": "https://azure.microsoft.com/",
        "Jira": "https://www.atlassian.com/software/jira",
        "Postman": "https://www.postman.com/",
        "Kibana": "https://www.elastic.co/kibana",
        "Azure DevOps": "https://azure.microsoft.com/products/devops/",
        "GitHub Actions": "https://github.com/features/actions",
        "SharePoint": "https://www.microsoft.com/microsoft-365/sharepoint/collaboration",
        "Maven": "https://maven.apache.org/",
        "Docker": "https://www.docker.com/",
        "Render": "https://render.com/",
        "OpenAPI / Swagger": "https://swagger.io/specification/",
        // AI
        "GitHub Copilot": "https://github.com/features/copilot",
        "Google NotebookLM": "https://notebooklm.google.com/",
        "Google Antigravity": "https://antigravity.google/",
        "ChatGPT": "https://openai.com/chatgpt",
        "Claude Code": "https://www.anthropic.com/claude-code",
        "Devin": "https://devin.ai/",
        "Graphify": "https://github.com/safishamsi/graphify"
    };

    const skillCategories = [
        {
            title: t('skills.categories.frontend'),
            icon: "fa-code",
            skills: ["Angular 13+", "React", "JavaScript (ES6+)", "HTML5/CSS3", "jQuery", "Thymeleaf", "HTMX", "Bootstrap"]
        },
        {
            title: t('skills.categories.backend'),
            icon: "fa-server",
            skills: [".NET Core / C#", "Entity Framework", "LINQ", "Java 21", "Spring Boot", "Spring Security / JWT", "Spring Data JPA", "DDD", "xUnit", "Moq", "JUnit 5", "ArchUnit", "SQL Server", "MySQL", "PostgreSQL", "Flyway", "Intersystems IRIS"]
        },
        {
            title: t('skills.categories.tools'),
            icon: "fa-cloud",
            skills: ["Git / GitLab", "Azure", "Azure DevOps", "GitHub Actions", "Docker", "Maven", "Render", "OpenAPI / Swagger", "SharePoint", "Jira", "Postman", "Kibana"]
        },
        {
            title: t('skills.categories.ai'),
            icon: "fa-robot",
            skills: ["GitHub Copilot", "Google NotebookLM", "Google Antigravity", "Claude Code", "Devin", "Graphify", "ChatGPT"]
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section id="skills" className="section-padding">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <i className="fas fa-laptop-code" aria-hidden="true"></i>{t('skills.title')}
            </motion.h2>

            <motion.div
                className="skills-grid"
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
            >
                {skillCategories.map((category, index) => (
                    <motion.div key={index} className="skill-card" variants={item}>
                        <div className="card-icon">
                            <i className={`fas ${category.icon}`}></i>
                        </div>
                        <h3>{category.title}</h3>
                        <div className="skill-tags">
                            {category.skills.map((skill, i) => (
                                <a
                                    key={i}
                                    href={techUrls[skill]}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="tag tag-link"
                                >
                                    {skill}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;
