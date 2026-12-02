
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { FaCalendarAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
    const experiences = [
        {
            company: "Datavalley",
            role: "Foundations of AI & ML Intern",
            period: "Dec 2025 - Mar 2026",
            description: [
                "Engineered and evaluated supervised and unsupervised AI/ML workflows over a four-month internship.",
                "Applied data preprocessing and model-training pipelines to structured datasets."
            ],
            tech: ["AI & ML", "Data Preprocessing", "Model Training"],
            certificate: "/certificates/datavalley-ai-ml-internship.jpeg"
        },
        {
            company: "Incuxai",
            role: "Full Stack Web Development Intern",
            period: "Nov 2025 - Jan 2026",
            description: [
                "Built responsive full-stack web modules integrating HTML, CSS, and JavaScript interfaces with backend API endpoints and database workflows.",
                "Worked on an Internship Management Portal."
            ],
            tech: ["HTML", "CSS", "JavaScript", "APIs", "Databases"],
            certificate: "/certificates/incuxai-full-stack-internship.jpeg"
        },
        {
            company: "SmartBridge Educational Services",
            role: "Virtual Intern in AI & ML",
            period: "Short-term virtual internship",
            description: [
                "Implemented applied machine-learning models and completed structured AI/ML exercises focused on model training, evaluation, and feature analysis."
            ],
            tech: ["AI & ML", "Model Training", "Feature Analysis"]
        }
    ];

    return (
        <section id="experience" className="experience-section">
            <motion.div
                className="section-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <h2 className="section-title">Where I've Worked</h2>
                <div className="line"></div>
            </motion.div>

            <div className="experience-container">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        className="experience-card glass-panel"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="exp-header">
                            <div>
                                <h3 className="exp-role">{exp.role}</h3>
                                <span className="exp-company">@ {exp.company}</span>
                            </div>
                            <div className="exp-period">
                                <FaCalendarAlt /> {exp.period}
                            </div>
                        </div>

                        <ul className="exp-list">
                            {exp.description.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>

                        <div className="exp-tech">
                            {exp.tech.map((t, i) => (
                                <span key={i}>{t}</span>
                            ))}
                        </div>
                        {exp.certificate && (
                            <a className="btn exp-certificate" href={exp.certificate} target="_blank" rel="noopener noreferrer">
                                View certificate
                            </a>
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
