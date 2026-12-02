
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { FaGithub, FaRegFolder } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "HirePilot AI",
            description: "An AI-powered resume analyzer that parses candidate profiles, recommends best-fit skills and target job roles, and conducts automated mock interviews.",
            tags: ["AI", "Resume Analysis", "Mock Interviews"],
            links: { code: "https://github.com/Fawaz-cmd" }
        },
        {
            title: "AeroMouse",
            description: "A camera-supported computer-vision interface for touchless, real-time cursor control, including mouse clicks and scrolling through finger-gesture tracking.",
            tags: ["Computer Vision", "Gesture Tracking", "Human-Computer Interaction"],
            links: { code: "https://github.com/Fawaz-cmd" }
        },
        {
            title: "AI Sports Talent Assessment App",
            description: "An AI-driven sports analytics application that evaluates athlete performance metrics and generates actionable training recommendations.",
            tags: ["AI & ML", "Sports Analytics", "Performance Assessment"],
            links: { code: "https://github.com/Fawaz-cmd" }
        }
    ];

    return (
        <section id="projects" className="projects-section">
            <motion.div
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <h2 className="section-title">Some Things I've Built</h2>
                <div className="line"></div>
            </motion.div>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className="project-card glass-panel"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -7 }}
                    >
                        <div className="card-header">
                            <div className="folder-icon">
                                <FaRegFolder />
                            </div>
                            <div className="card-links">
                                <a href={project.links.code} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
                                    <FaGithub />
                                </a>
                            </div>
                        </div>

                        <h3 className="project-title">{project.title}</h3>

                        <div className="project-description">
                            <p>{project.description}</p>
                        </div>

                        <ul className="project-tech-list">
                            {project.tags.map((tag, i) => (
                                <li key={i}>{tag}</li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
