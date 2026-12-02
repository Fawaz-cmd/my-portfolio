import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { FaAward, FaTrophy } from 'react-icons/fa';
import './Certifications.css';

const certifications = [
    {
        title: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services',
        date: 'Issued July 2026 · Expires July 2029',
        file: '/certificates/aws-cloud-practitioner.jpeg'
    },
    {
        title: 'Fundamentals of Deep Learning',
        issuer: 'NVIDIA',
        date: 'Issued February 2026',
        file: '/certificates/nvidia-fundamentals-deep-learning.jpeg'
    },
    {
        title: 'Back-End Developer - ABAP Cloud',
        issuer: 'SAP Certified',
        date: 'Issued September 2026 · Expires September 2027',
        file: '/certificates/sap-back-end-developer-abap-cloud.jpeg'
    },
    {
        title: 'Agentic AI Certified Foundations Associate',
        issuer: 'Oracle',
        date: 'Issued August 2026',
        file: '/certificates/oracle-agentic-ai-foundations.jpeg'
    },
    {
        title: 'Java Full Stack',
        issuer: 'Wipro TalentNext · Digital Skills Readiness Program',
        date: 'Completed July-October 2026',
        file: '/certificates/wipro-java-full-stack.jpeg'
    },
    {
        title: 'Software Engineering Job Simulation',
        issuer: 'JPMorgan Chase & Co. · Forage',
        date: 'Completed May 2026',
        file: '/certificates/jpmorgan-software-engineering-simulation.jpeg'
    }
];

const achievements = [
    'Organized a TEDx event',
    'Generative AI Workshop at IIT Hyderabad by YAICESSSolutions',
    'Google DevFest Hyderabad',
    'Hack2Skill Hackathon (Google Agentic AI)',
    'HackWithHyderabad Hackathon',
    'Ethical Hacking Workshop'
];

const DocumentCard = ({ document }) => (
    <motion.article
        className="document-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
    >
        <div className="document-info">
            <span className="document-issuer">{document.issuer}</span>
            <h4>{document.title}</h4>
            <p className="document-date">{document.date}</p>
            <a
                className="document-link btn"
                href={document.file}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${document.title} certificate in a new tab`}
            >
                View certificate
            </a>
        </div>
    </motion.article>
);

const Certifications = () => (
    <section id="certifications" className="certifications">
        <div className="container">
            <motion.h2
                className="section-title"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                Credentials & <span className="gradient-text">Impact</span>
            </motion.h2>

            <div className="credential-group">
                <h3 className="column-header"><FaAward /> Certifications & Courses</h3>
                <div className="document-grid">
                    {certifications.map((certification) => (
                        <DocumentCard key={certification.title} document={certification} />
                    ))}
                </div>
            </div>

            <div className="credential-group achievements-group">
                <h3 className="column-header"><FaTrophy /> Achievements & Participation</h3>
                <div className="achievements-grid">
                    {achievements.map((achievement) => (
                        <div className="achievement-item glass-panel" key={achievement}>
                            <span className="bullet"></span>
                            {achievement}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </section>
);

export default Certifications;
