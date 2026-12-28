import './skills.css';

const skillGroups = [
    { title: "Backend", skills: ["PHP", "Laravel", "Eloquent ORM", "Laravel Queues"] },
    { title: "Databases & Cache", skills: ["MySQL", "Redis"] },
    { title: "APIs & Integrations", skills: ["REST APIs", "Firebase Cloud Messaging"] },
    { title: "Frontend", skills: ["React.js", "JavaScript"] },
    { title: "Tools", skills: ["Git"] },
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
