import './skills.css';
import { motion, useReducedMotion } from 'framer-motion';

const skillGroups = [
    { number: "01", title: "Backend Engineering", skills: ["PHP", "Laravel", "Eloquent ORM", "Laravel Queues & Jobs", "Events & Listeners", "Laravel Notifications", "Laravel Sanctum", "Laravel Scheduler"] },
    { number: "02", title: "Data & Storage", skills: ["MySQL", "Redis", "Database Transactions", "Database Indexing"] },
    { number: "03", title: "APIs & Integrations", skills: ["REST APIs", "Firebase Cloud Messaging", "Postman"] },
    { number: "04", title: "Frontend", skills: ["React.js", "JavaScript"] },
    { number: "05", title: "Tools & Workflow", skills: ["Git", "GitHub", "Branch-Based Workflow"] },
];

const Skills = () => {
    const reduceMotion = useReducedMotion();
    return (
        <section id="skills" className="skills dark-section">
            <div className="section-head">
                <p className="eyebrow">03 / Technical Toolkit</p>
                <h2 className="section-title">Engineering <span className="title-period">Stack.</span></h2>
                <p className="section-intro">Technologies and practices I use to build, integrate, and maintain backend applications.</p>
            </div>
            <div className="skills-grid">
                {skillGroups.map((group, index) => (
                    <motion.article
                        key={group.title}
                        className="skill-group"
                        initial={{ opacity: 0, y: reduceMotion ? 0 : 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: .55, delay: index * .07 }}
                    >
                        <span className="skill-number">{group.number}</span>
                        <h3>{group.title}</h3>
                        <ul>
                            {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                        </ul>
                    </motion.article>
                ))}
            </div>
            <div className="section-coordinate">TECHNICAL INDEX / MT-02</div>
        </section>
    );
};
export default Skills;
