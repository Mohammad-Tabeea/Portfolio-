import { useEffect, useState } from 'react'
import Header from './component/1-header/Header'
import Hero from './component/2-hero/Hero'
import Skills from './component/6-skills/Skills'
import Experience from './component/7-experience/Experience'
import Main from './component/3-main/Main'
import Contact from './component/4-contact/Contact'
import Footer from './component/5-footer/Footer'

function App() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [])

  return (
    <div id='up' className='container'>
      <Header />
      <Hero />
      <div className='divider' />
      <Skills />
      <div className='divider' />
      <Experience />
      <div className='divider' />
      <Main />
      <div className='divider' />
      <Contact />
      <div className='divider' />
      <Footer />

      <a
        style={{ opacity: showScroll ? 1 : 0, transition: "0.4s", pointerEvents: showScroll ? "auto" : "none" }}
        href="#up"
        aria-label="Back to top">
        <button className='icon-keyboard_arrow_up scroll2Top' aria-label="Back to top"></button>
      </a>
    </div>
  );
}
export default App
