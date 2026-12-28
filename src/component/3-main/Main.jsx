import { useState } from 'react';
import './main.css';
import { AnimatePresence, motion } from 'framer-motion';

// Real projects only. No metrics are shown until Mohammad confirms them,
// and a link is added only when it actually works (Khaddmini's repo is private).
const projects = [
    {
        title: "Khaddmini",
        categories: ["laravel"],
        description: "A local services recommendation platform that helps users discover and connect with local service providers.",
        stack: "Laravel · REST APIs · MySQL",
        link: null,
    },
    {
        title: "Multi-Tenant Task Management System",
        categories: ["laravel", "saas"],
        description: "Designed and built a multi-tenant task management system on a shared MySQL database. The application resolves each employee’s company UUID from their authenticated company relationship and applies it to controller-level queries for tenant isolation, with additional user-level data scoping. Used Eloquent ORM and Query Builder, database transactions, and individual and composite indexes.",
        stack: "Laravel · MySQL · REST APIs",
        link: null,
    },
    {
        title: "School Mobile App Backend",
        categories: ["api"],
        description: "Backend and API integration for a school mobile application, serving the app's data and user flows.",
        stack: "Laravel · REST APIs · Firebase Cloud Messaging",
        link: null,
    },
    {
        title: "TaskFlow API",
        categories: ["laravel", "api"],
        description: "A clean, scalable task management RESTful API built with Laravel 12.",
        stack: "Laravel 12 · PHP · REST APIs",
        link: "https://github.com/Mohammad-Tabeea/TaskFlow-API",
    },
]

const filters = [
    { id: "all", label: "All Projects" },
    { id: "laravel", label: "Laravel & APIs" },
    { id: "saas", label: "Multi-Tenancy" },
    { id: "api", label: "Mobile Backend" },
]

const Main = () => {
    const [currentActive, setCurrentActive] = useState("all");
    const visibleProjects = currentActive === "all"
        ? projects
        : projects.filter((item) => item.categories.includes(currentActive));

    return (
        <main id="projects" className='projects'>
            <div className="projects-head flex">
                <div className="section-head">
                    <p className="eyebrow">Portfolio</p>
                    <h2 className="section-title">Selected Projects</h2>
                </div>
                <div className='project-filters flex' role="group" aria-label="Filter projects">
                    {filters.map((filter) => (
                        <button
                            key={filter.id}
                            onClick={() => setCurrentActive(filter.id)}
                            aria-pressed={currentActive === filter.id}
                            className={currentActive === filter.id ? "filter-btn active" : "filter-btn"}>
                            {filter.label}
                        </button>
                    ))}
                </div>
            </div>

            <section className='projects-grid'>
                <AnimatePresence>
                    {visibleProjects.map((item) => (
                        <motion.article
                            layout
                            initial={{ opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.94 }}
                            transition={{ type: "spring", damping: 16, stiffness: 160 }}
                            key={item.title} className='card'>
                            <div className="card-banner" aria-hidden="true">
                                <span className="card-banner-mark">&lt;/&gt;</span>
                            </div>
                            <div className="box">
                                <h3 className='title'>{item.title}</h3>
                                <p className='sub-title'>{item.description}</p>
                                <ul className="card-stack flex" aria-label={`${item.title} technologies`}>
                                    {item.stack.split(" · ").map((tech) => (
                                        <li key={tech} className="chip">{tech}</li>
                                    ))}
                                </ul>
                                {item.link && (
                                    <a className='link flex' href={item.link} target="_blank" rel="noreferrer">
                                        View on GitHub
                                        <span className="icon-arrow_forward" aria-hidden="true"></span>
                                    </a>
                                )}
                            </div>
                        </motion.article>
                    ))}
                </AnimatePresence>
            </section>
        </main>
    );
}
export default Main;
