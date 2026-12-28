import './header.css';
import { useEffect, useState } from 'react';

const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
];

const Header = () => {
    const [showModal, setShowModal] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem("currentMode") ?? "dark");

    useEffect(() => {
        document.body.classList.toggle("light", theme === "light");
        document.body.classList.toggle("dark", theme !== "light");
    }, [theme]);

    const toggleTheme = () => {
        const next = theme === "dark" ? "light" : "dark";
        localStorage.setItem("currentMode", next);
        setTheme(next);
    };

    return (
        <header className="site-header flex">
            <a className="brand flex" href="#about" aria-label="MOHATAB — back to top">
                <img src="/mohatab-logo.png" alt="" width="40" height="40" />
                <span>MOHATAB</span>
            </a>

            <nav aria-label="Main navigation">
                <ul className="flex">
                    {links.map((link) => (
                        <li key={link.href}><a href={link.href}>{link.label}</a></li>
                    ))}
                </ul>
            </nav>

            <div className="header-actions flex">
                <button
                    onClick={toggleTheme}
                    className='mood flex'
                    aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
                    <span className={theme === "dark" ? 'icon-moon-o' : 'icon-sun'} aria-hidden="true"></span>
                </button>
                <button
                    onClick={() => setShowModal(true)}
                    className='menu icon-menu flex'
                    aria-label="Open menu" />
            </div>

            {showModal && (
                <div className="fixed">
                    <ul className="modal">
                        <li>
                            <button
                                className='icon-close'
                                onClick={() => setShowModal(false)}
                                aria-label="Close menu" />
                        </li>
                        {links.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} onClick={() => setShowModal(false)}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}
export default Header;
