import { useEffect, useState } from 'react'
import Header from './component/1-header/Header'
import Hero from './component/2-hero/Hero'
import Experience from './component/7-experience/Experience'
import Main from './component/3-main/Main'
import Skills from './component/6-skills/Skills'
import Contact from './component/4-contact/Contact'
import Footer from './component/5-footer/Footer'

function App() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [])

  return (
    <div id="up" className="container">
      <Header />
      <Hero />
      <Experience />
      <Main />
      <Skills />
      <Contact />
      <Footer />
      <a
        className="back-to-top"
        style={{ opacity: showScroll ? 1 : 0, pointerEvents: showScroll ? "auto" : "none" }}
        href="#up"
        aria-label="Back to top">
        <span className="icon-keyboard_arrow_up" aria-hidden="true" />
      </a>
    </div>
  );
}
export default App
