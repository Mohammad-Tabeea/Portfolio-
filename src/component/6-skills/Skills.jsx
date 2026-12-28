import './skills.css';

const skillGroups = [
    { title: "Backend", skills: ["PHP", "Laravel", "Eloquent ORM", "Laravel Queues & Jobs", "Events & Listeners", "Laravel Notifications", "Laravel Sanctum", "Laravel Scheduler"] },
    { title: "Databases & Cache", skills: ["MySQL", "Redis", "Database Transactions", "Database Indexing"] },
    { title: "APIs & Integrations", skills: ["REST APIs", "Firebase Cloud Messaging", "Postman"] },
    { title: "Frontend", skills: ["React.js", "JavaScript"] },
    { title: "Tools & Collaboration", skills: ["Git", "GitHub", "Branch-Based Workflow"] },
];

const Skills = () => {
    return (
        <section id="skills" className="skills">
            <div className="section-head">
                <p className="eyebrow">What I Do Best</p>
                <h2 className="section-title">Skills</h2>
            </div>
            <div className="skills-grid">
                {skillGroups.map((group) => (
                    <div key={group.title} className="skill-group">
                        <h3>{group.title}</h3>
                        <ul className="flex" aria-label={`${group.title} skills`}>
                            {group.skills.map((skill) => (
                                <li key={skill} className="chip">{skill}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
export default Skills;
