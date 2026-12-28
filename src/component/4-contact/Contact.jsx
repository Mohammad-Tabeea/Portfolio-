import './contact.css';
import { useForm, ValidationError } from '@formspree/react';

const Contact = () => {
    const [state, handleSubmit] = useForm("mblrewjk");
    return (
        <section id="contact" className="contact-us">
            <div className="section-head">
                <p className="eyebrow">04 / Start a Conversation</p>
                <h2 className="section-title">Have a project in <span className="title-period">mind?</span></h2>
                <p className="section-intro">Open to remote Backend Developer roles and contract Laravel projects.</p>
            </div>
            <div className="contact-layout">
                <div className="contact-info">
                    <p className="contact-lead">Let's talk about building dependable software, improving an existing backend, or joining your engineering team.</p>
                    <ul className="contact-facts">
                        <li><span className="fact-label">Location</span><span>Damascus, Syria — working remotely</span></li>
                        <li><span className="fact-label">Email</span><a href="mailto:Mohammadtabeea48@gmail.com">Mohammadtabeea48@gmail.com</a></li>
                        <li><span className="fact-label">Focus</span><span>PHP · Laravel · REST APIs · MySQL · Redis</span></li>
                        <li>
                            <span className="fact-label">Profiles</span>
                            <span className="contact-socials">
                                <a className="icon icon-linkedin-square" aria-label="Mohammad Tabeea on LinkedIn" href="https://www.linkedin.com/in/mohammad-tabeea-0390801a0/" target="_blank" rel="noreferrer" />
                                <a className="icon icon-github" aria-label="Mohammad Tabeea on GitHub" href="https://github.com/Mohammad-Tabeea" target="_blank" rel="noreferrer" />
                                <a className="icon icon-instagram" aria-label="Mohammad Tabeea on Instagram" href="https://www.instagram.com/mohammadtabeea" target="_blank" rel="noreferrer" />
                            </span>
                        </li>
                    </ul>
                </div>
                <form onSubmit={handleSubmit} className="contact-form">
                    <div className="field">
                        <label htmlFor="email">Email Address</label>
                        <input autoComplete="email" required type="email" name="email" id="email" placeholder="Your email" />
                        <ValidationError prefix="Email" field="email" errors={state.errors} />
                    </div>
                    <div className="field">
                        <label htmlFor="message">Your Message</label>
                        <textarea required name="message" id="message" placeholder="Tell me a little about your project..." />
                        <ValidationError prefix="Message" field="message" errors={state.errors} />
                    </div>
                    <button type="submit" disabled={state.submitting} className="submit btn btn-primary">
                        {state.submitting ? "Sending..." : "Send Message"} <span aria-hidden="true">↗</span>
                    </button>
                    {state.succeeded && <p className="form-success" role="status">Thank you. Your message has been sent.</p>}
                </form>
            </div>
        </section>
    );
};
export default Contact;
