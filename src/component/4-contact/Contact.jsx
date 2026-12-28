import './contact.css';
import { useForm, ValidationError } from '@formspree/react';

const Contact = () => {
    const [state, handleSubmit] = useForm("mblrewjk");

    return (
        <section id="contact" className='contact-us'>
            <div className="section-head">
                <p className="eyebrow">Get In Touch</p>
                <h2 className="section-title">Contact Me</h2>
            </div>

            <div className="contact-layout">
                <div className="contact-info">
                    <p className='sub-title'>
                        Open to remote Backend Developer roles and contract Laravel projects.
                        Send me a message and I will get back to you.
                    </p>
                    <ul className="contact-facts">
                        <li>
                            <span className="fact-label">Location</span>
                            <span>Damascus, Syria — working remotely</span>
                        </li>
                        <li>
                            <span className="fact-label">Email</span>
                            <a href="mailto:Mohammadtabeea48@gmail.com">Mohammadtabeea48@gmail.com</a>
                        </li>
                        <li>
                            <span className="fact-label">Focus</span>
                            <span>PHP · Laravel · REST APIs · MySQL · Redis</span>
                        </li>
                        <li>
                            <span className="fact-label">Profiles</span>
                            <span className="contact-socials flex">
                                <a className="icon icon-linkedin-square" aria-label="Mohammad Tabeea on LinkedIn" href="https://www.linkedin.com/in/mohammad-tabeea"></a>
                                <a className="icon icon-github" aria-label="Mohammad Tabeea on GitHub" href="https://github.com/Mohammad-Tabeea"></a>
                                <a className="icon icon-instagram" aria-label="Mohammad Tabeea on Instagram" href="https://www.instagram.com/mohammadtabeea"></a>
                            </span>
                        </li>
                    </ul>
                </div>

                <form onSubmit={handleSubmit} className='contact-form'>
                    <div className="field">
                        <label htmlFor="email">Email Address</label>
                        <input autoComplete='off' required type="email" name="email" id="email" placeholder="Your email" />
                        <ValidationError
                            prefix="Email"
                            field="email"
                            errors={state.errors}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="message">Your Message</label>
                        <textarea required name="message" id="message" placeholder="Your message..."></textarea>
                        <ValidationError
                            prefix="Message"
                            field="message"
                            errors={state.errors}
                        />
                    </div>
                    <button type="submit" disabled={state.submitting} className='submit btn btn-primary'>
                        {state.submitting ? "Sending..." : "Send Message"}
                    </button>
                    {state.succeeded && (
                        <p className="form-success" role="status">
                            <span className="success-check" aria-hidden="true">✓</span>
                            Thanks for your message. I will reply soon.
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}
export default Contact;
