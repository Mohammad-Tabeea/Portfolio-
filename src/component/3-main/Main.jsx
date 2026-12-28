import { useState } from 'react';
import './main.css';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

// Project descriptions are kept factual. Decorative diagrams are visual motifs,
// not screenshots or claims about a product interface.
const projects = [
    {
        title: "Khaddmini — Local Services & Recommendation Platform",
        categories: ["laravel", "api"],
        description: "Graduation project: a multi-service platform featuring a multi-criteria provider recommendation engine with dynamic ranking and evaluation metrics. Implemented asynchronous real-time push notification pipelines using Firebase Cloud Messaging (FCM) for service request status updates. Designed a high-availability backend with Layered Architecture (Controllers, Services, Repositories, DTOs) and local server Load Balancing to handle spikes in concurrent user traffic. Engineered optimized spatial and relational MySQL queries to match clients with nearby service providers.",
        stack: "Laravel · MySQL · Firebase Cloud Messaging (FCM) · Load Balancing · Layered Architecture · REST APIs",
        link: null,
        type: "SERVICE & RECOMMENDATION PLATFORM",
    },
    {
        title: "Task Management System — Multi-Tenant Platform",
        categories: ["laravel", "saas"],
        description: "Built a full multi-tenant task management platform supporting complete data isolation per company on a shared MySQL database. The application resolves each employee’s company UUID from their authenticated company relationship and applies it to controller-level queries, with additional user-level data scoping. Used Eloquent ORM and Query Builder, database transactions, and individual and composite indexes. Implemented task delegation, progress tracking, Role-Based Access Control (RBAC), and team management dashboards, with a focus on backend reliability and high-concurrency database handling.",
        stack: "Laravel · MySQL · REST APIs · Multi-Tenant Architecture",
        link: null,
        type: "SYSTEM ARCHITECTURE",
    },
    {
        title: "Spring Private School Mobile App Backend",
        categories: ["api"],
        description: "Engineered a comprehensive backend system managing students, teachers, classes, grades, and attendance tracking. Designed and documented secure RESTful APIs consumed by a Flutter mobile application for real-time synchronization.",
        stack: "Laravel · RESTful APIs · Flutter Integration",
        link: null,
        type: "MOBILE BACKEND",
    },
    {
        title: "Medicine Warehouse System",
        categories: ["laravel", "api"],
        description: "Created an enterprise-level platform for doctors and pharmacists to manage inventory, catalog browsing, and medicine transactions. Built an interactive Admin Dashboard with React.js for order status tracking, stock alerts, and financial reporting.",
        stack: "Laravel · React.js · MySQL",
        link: null,
        type: "INVENTORY & ADMIN PLATFORM",
    },
    {
        title: "TaskFlow API",
        categories: ["laravel", "api"],
        description: "A clean, scalable task management RESTful API built with Laravel 12.",
        stack: "Laravel 12 · PHP · RESTful APIs",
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
