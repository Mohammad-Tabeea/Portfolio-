import './experience.css';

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
    return (
        <section id="experience" className="experience">
            <div className="section-head">
                <p className="eyebrow">Career Path</p>
                <h2 className="section-title">Experience</h2>
            </div>
            <ol className="timeline">
                {entries.map((entry) => (
                    <li key={entry.role} className="timeline-item">
                        <span className="timeline-dot" aria-hidden="true"></span>
                        <div className="timeline-body">
                            <div className="timeline-top flex">
                                <h3>{entry.role}</h3>
                                <span className="chip timeline-period">{entry.period}</span>
                            </div>
                            <p className="timeline-place">{entry.place}</p>
                            <p className="timeline-description">{entry.description}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
export default Experience;
