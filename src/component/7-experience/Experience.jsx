import './experience.css';
import { motion, useReducedMotion } from 'framer-motion';

const entries = [
    {
        role: "Web Developer — Freelance / Self-Employed",
        place: "Damascus, Syria",
        period: "Sep 2024 — Present",
        description: "Designed and delivered custom full-stack web applications for small business clients using Laravel and React.js. Implemented clean software architectures with the Service-Repository Pattern and DTOs to maximize maintainability and scalability. Developed scalable RESTful APIs and integrated third-party services and payment / notification systems. Optimized database queries and system components to improve response times and application speed.",
    },
    {
        role: "Laravel Backend Developer — Brain Click Ads",
        place: "Remote · Dubai, UAE",
        period: "Jan 2022 — Aug 2024",
        description: "Engineered and maintained high-concurrency web applications using the Laravel framework. Collaborated with cross-functional UI/UX and marketing teams to implement backend features aligned with business requirements. Structured Role-Based Access Control (RBAC), database schemas, and robust user authentication workflows. Built and maintained RESTful APIs for web and mobile applications; worked with MySQL and Redis, Laravel Queues and Jobs, Events and Listeners, Notifications, Firebase Cloud Messaging (FCM), Sanctum, and Scheduler for recurring tasks and database backups. Conducted code reviews, fixed critical application bugs, improved database performance, tested APIs with Postman, and collaborated through Git and GitHub using a separate branch for each task.",
    },
    {
        role: "B.Sc. in Information Engineering — Damascus University",
        place: "Software Engineering Department · Damascus, Syria",
        period: "Graduated · August 2026",
        description: "Bachelor of Science in Information Engineering, with a focus on Computer Software Engineering.",
    },
];

const Experience = () => {
    const reduceMotion = useReducedMotion();
    return (
        <section id="experience" className="experience dark-section">
            <div className="section-head">
                <p className="eyebrow">01 / Career Path</p>
                <h2 className="section-title">Experience<span className="title-period">.</span></h2>
                <p className="section-intro">The roles, teams, and systems behind my engineering experience.</p>
            </div>
            <ol className="timeline">
                {entries.map((entry, index) => (
                    <motion.li
                        key={entry.role}
                        className="timeline-item"
                        initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="timeline-index">0{index + 1}</span>
                        <span className="timeline-dot" aria-hidden="true" />
                        <div className="timeline-body">
                            <div className="timeline-top">
                                <h3>{entry.role}</h3>
                                <span className="timeline-period">{entry.period}</span>
                            </div>
                            <p className="timeline-place">{entry.place}</p>
                            <p className="timeline-description">{entry.description}</p>
                        </div>
                    </motion.li>
                ))}
            </ol>
            <div className="section-coordinate">CAREER RECORD / MT-01</div>
        </section>
    );
};
export default Experience;
