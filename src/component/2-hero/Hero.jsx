import './hero.css';
import { motion, useReducedMotion } from 'framer-motion';

const techChips = ["PHP", "Laravel", "React.js", "RESTful APIs", "MySQL", "Redis"];

const Hero = () => {
    const reduceMotion = useReducedMotion();
    const reveal = {
        hidden: { opacity: 0, y: reduceMotion ? 0 : 28 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <section id="about" className="hero">
            <div className="hero-topline">
                <span>INDEPENDENT SOFTWARE ENGINEER</span>
                <span className="hero-coordinate">33°30&apos; N&nbsp; / &nbsp;36°17&apos; E</span>
            </div>
            <div className="hero-main">
                <div className="hero-copy">
                    <motion.div initial="hidden" animate="visible" variants={reveal}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                        <p className="hero-kicker">
                            <span className="availability-dot" aria-hidden="true" />
                            Open to remote opportunities
                        </p>
                        <h1 className="hero-name">
                            MOHAMMAD
                            <span>TABEEA<span className="hero-name-period">.</span></span>
                        </h1>
                        <div className="hero-role-row">
                            <span className="hero-rule" />
                            <h2>Backend Software Engineer</h2>
                        </div>
                        <p className="sub-title">
                            I&apos;m a results-driven Software Engineer and backend-focused Full-Stack Developer
                            with 4+ years of experience specializing in Laravel and React. I design scalable
                            RESTful APIs, multi-tenant architectures, dynamic recommendation algorithms, and
                            high-concurrency systems, backed by Object-Oriented Programming (OOP), layered
                            design patterns, and clean code principles. Based in Damascus, Syria — open to
                            remote opportunities.
                        </p>
                        <div className="hero-actions flex">
                            <a className="btn btn-primary" href="#projects">Explore selected work <span className="icon-arrow_forward" aria-hidden="true" /></a>
                            <a className="btn btn-outline" href="/Mohammad_Tabeea_CV.pdf" download>Download CV</a>
                        </div>
                        <ul className="hero-chips flex" aria-label="Core technologies">
                            {techChips.map((chip, index) => (
                                <li key={chip} className="chip"><span>0{index + 1}</span>{chip}</li>
                            ))}
                        </ul>
                        <div className="all-icons flex" aria-label="Social profiles">
                            <a className="icon icon-linkedin-square" aria-label="Mohammad Tabeea on LinkedIn" href="https://www.linkedin.com/in/mohammad-tabeea-0390801a0/" target="_blank" rel="noreferrer" />
                            <a className="icon icon-github" aria-label="Mohammad Tabeea on GitHub" href="https://github.com/Mohammad-Tabeea" target="_blank" rel="noreferrer" />
                            <a className="icon icon-instagram" aria-label="Mohammad Tabeea on Instagram" href="https://www.instagram.com/mohammadtabeea" target="_blank" rel="noreferrer" />
                        </div>
                    </motion.div>
                </div>
                <motion.aside className="hero-visual"
                    initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    aria-label="Portrait and location">
                    <div className="portrait-frame">
                        <span className="portrait-index">PROFILE / 001</span>
                        <img className="avatar" src="/photo_2025-05-19_21-44-18-removebg-preview.png" alt="Mohammad Tabeea" />
                        <span className="portrait-crosshair" aria-hidden="true">+</span>
                    </div>
                    <div className="hero-location">
                        <span className="location-line" />
                        <div><span className="location-label">BASED IN</span><strong>Damascus, Syria</strong></div>
                    </div>
                </motion.aside>
            </div>
            <div className="hero-bottomline">
                <span>BACKEND SYSTEMS / API ENGINEERING</span>
                <a href="#experience">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
                <span>EST. 2022 — PRESENT</span>
            </div>
        </section>
    );
};

export default Hero;
