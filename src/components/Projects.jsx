import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

// Personal projects. Texts live in the translation files (projects.items.<key>);
// links and technologies are the same in every language.
const projectsData = [
    {
        key: 'monabank',
        tech: [
            'Java 21', 'Spring Boot', 'Spring Security / JWT', 'Auth0', 'Spring Data JPA',
            'PostgreSQL (Neon)', 'Flyway', 'Thymeleaf', 'HTMX', 'OpenAPI', 'ArchUnit',
            'JUnit 5', 'Docker', 'GitHub Actions', 'Render', 'Claude Code'
        ],
        variants: [
            {
                key: 'monolithic',
                repo: 'https://github.com/dawnrock/Proyect-DDD-Claude/tree/Monolithic',
                demo: 'https://mon-e-bank-monolithic.onrender.com'
            },
            {
                key: 'hexagonal',
                repo: 'https://github.com/dawnrock/Proyect-DDD-Claude/tree/Hexagonal',
                demo: 'https://proyect-ddd-claude.onrender.com'
            }
        ]
    }
];

const Projects = () => {
    const { t } = useTranslation();

    return (
        <section id="projects" className="section-padding">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <i className="fas fa-laptop-code" aria-hidden="true"></i>{t('projects.title')}
            </motion.h2>

            <div className="projects-list">
                {projectsData.map((project, index) => {
                    const base = `projects.items.${project.key}`;
                    const features = t(`${base}.features`, { returnObjects: true });
                    return (
                        <motion.article
                            key={project.key}
                            className="personal-project"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <header className="personal-project-header">
                                <h3>{t(`${base}.name`)}</h3>
                                <span className="date">{t(`${base}.date`)}</span>
                            </header>
                            <p className="personal-project-summary">{t(`${base}.summary`)}</p>

                            {Array.isArray(features) && (
                                <ul className="personal-project-features">
                                    {features.map((feature, i) => <li key={i}>{feature}</li>)}
                                </ul>
                            )}

                            <div className="tech-tags">
                                {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                            </div>

                            <div className="project-variants">
                                {project.variants.map((variant) => (
                                    <div key={variant.key} className="project-variant">
                                        <div className="project-variant-text">
                                            <h4>{t(`${base}.variants.${variant.key}.name`)}</h4>
                                            <p>{t(`${base}.variants.${variant.key}.desc`)}</p>
                                        </div>
                                        <div className="project-variant-links">
                                            <a href={variant.repo} target="_blank" rel="noopener noreferrer" className="btn secondary btn-small">
                                                <span className="btn-label"><i className="fab fa-github" aria-hidden="true"></i>{t('projects.repo')}</span>
                                            </a>
                                            <a href={variant.demo} target="_blank" rel="noopener noreferrer" className="btn primary btn-small">
                                                <span className="btn-label"><i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>{t('projects.demo')}</span>
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <p className="project-note">{t('projects.render_note')}</p>
                        </motion.article>
                    );
                })}
            </div>
        </section>
    );
};

export default Projects;
