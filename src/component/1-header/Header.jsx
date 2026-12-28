import './header.css';
import { useEffect, useState } from 'react';

const links = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
];

const Header = () => {
    const [showModal, setShowModal] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 32);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!showModal) return undefined;
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') setShowModal(false);
        };
        document.addEventListener('keydown', handleKeyDown);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = '';
        };
    }, [showModal]);

    const closeMenu = () => setShowModal(false);

    return (
        <header className={'site-header flex' + (isScrolled ? ' is-scrolled' : '')}>
            <a className="brand flex" href="#about" aria-label="MOHATAB — back to top">
                <img src="/mohatab-logo.png" alt="MOHATAB logo" width="40" height="40" />
                <span>MOHATAB</span>
            </a>
            <nav aria-label="Main navigation">
                <ul className="flex">
                    {links.map((link, index) => (
                        <li key={link.href}>
                            <a href={link.href}><span className="nav-index">0{index + 1}</span>{link.label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
            <div className="header-actions flex">
                <a className="header-availability" href="#contact">
                    <span className="availability-dot" aria-hidden="true" />
                    <span>Available for work</span>
                </a>
                <button onClick={() => setShowModal(true)} className="menu icon-menu flex" aria-label="Open menu" aria-expanded={showModal} />
            </div>
            {showModal && (
                <div className="mobile-menu" onClick={closeMenu}>
                    <div className="mobile-menu-panel" onClick={(event) => event.stopPropagation()}>
                        <div className="mobile-menu-top">
                            <span>Navigation</span>
                            <button className="icon-close" onClick={closeMenu} aria-label="Close menu" />
                        </div>
                        <ul>
                            {links.map((link, index) => (
                                <li key={link.href}>
                                    <a href={link.href} onClick={closeMenu}><span>0{index + 1}</span>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
