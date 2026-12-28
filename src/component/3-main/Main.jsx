import { useState } from 'react';
import './main.css';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

// Project descriptions are kept factual. Decorative diagrams are visual motifs,
// not screenshots or claims about a product interface.
const projects = [
    {
        title: "Multi-Tenant Task Management System",
        categories: ["laravel", "saas"],
        description: "Designed and built a multi-tenant task management system on a shared MySQL database. The application resolves each employee’s company UUID from their authenticated company relationship and applies it to controller-level queries for tenant isolation, with additional user-level data scoping. Used Eloquent ORM and Query Builder, database transactions, and individual and composite indexes.",
        stack: "Laravel · MySQL · REST APIs",
        link: null,
        type: "SYSTEM ARCHITECTURE",
    },
    {
        title: "Khaddmini",
        categories: ["laravel"],
        description: "A local services recommendation platform that helps users discover and connect with local service providers.",
        stack: "Laravel · REST APIs · MySQL",
        link: null,
        type: "SERVICE PLATFORM",
    },
    {
        title: "School Mobile App Backend",
        categories: ["api"],
        description: "Backend and API integration for a school mobile application, serving the app's data and user flows.",
        stack: "Laravel · REST APIs · Firebase Cloud Messaging",
        link: null,
        type: "MOBILE BACKEND",
    },
    {
        title: "TaskFlow API",
        categories: ["laravel", "api"],
        description: "A clean, scalable task management RESTful API built with Laravel 12.",
        stack: "Laravel 12 · PHP · REST APIs",
        link: "https://github.com/Mohammad-Tabeea/TaskFlow-API",
        type: "REST API",
    },
];

const filters = [
    { id: "all", label: "All Projects" },
    { id: "laravel", label: "Laravel & APIs" },
    { id: "saas", label: "Multi-Tenancy" },
    { id: "api", label: "Mobile Backend" },
];

const Main = () => {
    const [currentActive, setCurrentActive] = useState("all");
    const reduceMotion = useReducedMotion();
    const visibleProjects = currentActive === "all" ? projects : projects.filter((item) => item.categories.includes(currentActive));

    return (
        <main id="projects" className="projects">
            <div className="projects-head">
                <div className="section-head">
                    <p className="eyebrow">02 / Selected Work</p>
                    <h2 className="section-title">Built with <span className="title-period">Purpose.</span></h2>
                    <p className="section-intro">A selection of backend systems, APIs, and product work.</p>
                </div>
                <div className="project-filters" role="group" aria-label="Filter projects">
                    {filters.map((filter) => (
                        <button key={filter.id} onClick={() => setCurrentActive(filter.id)}
                            aria-pressed={currentActive === filter.id}
                            className={currentActive === filter.id ? "filter-btn active" : "filter-btn"}>
                            {filter.label}
                        </button>
                    ))}
                </div>
            </div>

            <section className="projects-grid">
                <AnimatePresence mode="popLayout">
                    {visibleProjects.map((item, index) => (
                        <motion.article
                            layout
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
                            transition={{ duration: .45, delay: index * .06 }}
                            key={item.title}
                            className={"project-card" + (index < 2 && currentActive === "all" ? " project-featured" : "")}
                        >
                            <div className="project-art" aria-hidden="true">
                                <span className="project-art-type">{item.type}</span>
                                <div className="diagram-lines"><i /><i /><i /><b /><b /><b /></div>
                                <span className="project-art-index">0{projects.indexOf(item) + 1}</span>
                            </div>
                            <div className="project-content">
                                <div className="project-meta"><span>CASE FILE / 0{projects.indexOf(item) + 1}</span><span>{item.type}</span></div>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <ul className="project-stack" aria-label={item.title + " technologies"}>
                                    {item.stack.split(" · ").map((tech) => <li key={tech}>{tech}</li>)}
                                </ul>
                                {item.link && <a className="project-link" href={item.link} target="_blank" rel="noreferrer">Explore repository <span aria-hidden="true">↗</span></a>}
                            </div>
                        </motion.article>
                    ))}
                </AnimatePresence>
            </section>
            <div className="projects-footnote">SELECTED PROJECTS / DETAILS REPRESENT IMPLEMENTED WORK</div>
        </main>
    );
};
export default Main;
