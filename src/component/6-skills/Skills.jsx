import './skills.css';
import { motion, useReducedMotion } from 'framer-motion';

const skillGroups = [
    {
        number: "01",
        title: "Backend Development",
        skills: ["PHP", "Laravel", "RESTful APIs", "JWT / Sanctum", "Eloquent ORM", "Layered Architecture", "DTOs", "Service-Repository Pattern", "Laravel Queues & Jobs", "Events & Listeners", "Laravel Notifications", "Laravel Scheduler"],
    },
    {
        number: "02",
        title: "Frontend Development",
        skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
    },
    {
        number: "03",
        title: "Databases & Architecture",
        skills: ["MySQL", "SQL Server", "Redis", "Relational Database Design", "Database Schemas", "Database Transactions", "Database Indexing", "Query Optimization", "Load Balancing", "Multi-Tenant Architectures", "High-Concurrency Systems", "Recommendation Engines"],
    },
    {
        number: "04",
        title: "APIs, Cloud & Messaging",
        skills: ["REST Integration", "Firebase Cloud Messaging (FCM)", "Real-time Notifications", "Third-Party Integrations", "Payment / Notification Systems"],
    },
    {
        number: "05",
        title: "Software Engineering",
        skills: ["Object-Oriented Programming (OOP)", "Clean Code", "Agile / Scrum", "Software Documentation", "Role-Based Access Control (RBAC)", "User Authentication"],
    },
    {
        number: "06",
        title: "Tools & Workflow",
        skills: ["Git", "GitHub", "Postman", "Branch-Based Workflow", "Code Reviews", "Debugging"],
    },
];

const Skills = () => {
    const reduceMotion = useReducedMotion();
    return (
        <section id="skills" className="skills dark-section">
            <div className="section-head">
                <p className="eyebrow">03 / Technical Toolkit</p>
                <h2 className="section-title">Engineering <span className="title-period">Stack.</span></h2>
                <p className="section-intro">Technologies, architectural concepts, and engineering practices across the applications I build and maintain.</p>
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
