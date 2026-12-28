import './experience.css';
import { motion, useReducedMotion } from 'framer-motion';

const entries = [
    {
        role: "Freelance Backend Developer",
        place: "Remote · Damascus, Syria",
        period: "Sep 2024 — Present",
        description: "Building backend systems and REST APIs with PHP and Laravel for contract projects, and open to remote Backend Developer roles.",
    },
    {
        role: "Laravel Backend Developer — Brain Click Web Design L.L.C.",
        place: "Remote · Dubai, UAE",
        period: "Jan 2022 — Aug 2024",
        description: "Worked on backend development across multiple client projects, implementing new features and modules while maintaining and improving existing systems. Built and maintained RESTful APIs for web and mobile applications using PHP and Laravel. Used MySQL and Redis, Laravel Queues and Jobs, Events and Listeners, Notifications, Firebase Cloud Messaging, Sanctum, and Scheduler for recurring tasks and database backups. Tested APIs with Postman and collaborated through Git and GitHub using a separate branch for each task.",
    },
    {
        role: "Information Engineering — Damascus University",
        place: "Computer Software Engineering",
        period: "Education",
        description: "Graduated from the Faculty of Information Engineering, Damascus University.",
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
