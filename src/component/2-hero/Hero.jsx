import './hero.css';
import { motion } from 'framer-motion';

const techChips = ["PHP", "Laravel", "REST APIs", "MySQL", "Redis", "System Design"];

const Hero = () => {
    return (
        <section id="about" className="hero">
            <div className="hero-copy">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}>
                    <span className="availability-badge">
                        <span className="availability-dot" aria-hidden="true"></span>
                        Open to remote opportunities
                    </span>
                    <h1 className="title">
                        Backend Software Engineer
                    </h1>
                    <p className="sub-title">
                        I&apos;m Mohammad Tabeea, a backend-focused software engineer with 4+ years
                        of experience building reliable backend systems, scalable REST APIs, and
                        data-driven applications using PHP, Laravel, MySQL, and Redis.
                        Based in Damascus, Syria — open to remote opportunities.
                    </p>
                    <div className="hero-actions flex">
                        <a className="btn btn-primary" href="#projects">
                            View Projects
                            <span className="icon-arrow_forward" aria-hidden="true"></span>
                        </a>
                        <a className="btn btn-outline" href="/Mohammad_Tabeea_CV.pdf" download>Download CV</a>
                        <a className="btn btn-outline" href="#contact">Contact Me</a>
                    </div>
                    <ul className="hero-chips flex" aria-label="Core technologies">
                        {techChips.map((chip) => (
                            <li key={chip} className="chip">{chip}</li>
                        ))}
                    </ul>
                    <div className="all-icons flex">
                        <a className="icon icon-linkedin-square" aria-label="Mohammad Tabeea on LinkedIn" href="https://www.linkedin.com/in/mohammad-tabeea-0390801a0/"></a>
                        <a className="icon icon-github" aria-label="Mohammad Tabeea on GitHub" href="https://github.com/Mohammad-Tabeea"></a>
                        <a className="icon icon-instagram" aria-label="Mohammad Tabeea on Instagram" href="https://www.instagram.com/mohammadtabeea"></a>
                    </div>
                </motion.div>
            </div>

            <div className="hero-visual">
                <div className="portrait-wrap">
                    <img
                        className="avatar"
                        src="/photo_2025-05-19_21-44-18-removebg-preview.png"
                        alt="Mohammad Tabeea" />
                </div>
                <div className="architecture-card" aria-hidden="true">
                    <p className="architecture-title">&lt;/&gt; SYSTEM ARCHITECTURE</p>
                    <div className="architecture-flow">
                        <span className="node">Client</span>
                        <span className="flow-arrow">→</span>
                        <span className="node">API</span>
                        <span className="flow-arrow">→</span>
                        <span className="node node-accent">Laravel</span>
                    </div>
                    <div className="architecture-branch">
                        <span className="node">MySQL</span>
                        <span className="node">Redis</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
export default Hero;
