import './footer.css';

const Footer = () => {
    return (
        <footer className='site-footer flex'>
            <a className="footer-brand flex" href="#about" aria-label="MOHATAB — back to top">
                <img src="/mohatab-logo.png" alt="" width="32" height="32" />
                <span>MOHATAB</span>
            </a>
            <ul className='flex'>
                <li><a href="#about">About</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
            <p>© {new Date().getFullYear()} Mohammad Tabeea. All rights reserved.</p>
        </footer>
    );
}
export default Footer;
