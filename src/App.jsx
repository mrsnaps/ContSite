import React, { useState } from 'react';
import About from './About';
import Contact from './Contact';

export default function App() {
  const [page, setPage] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  function NavLink({ id, children }) {
    return (
      <button
        onClick={() => { setPage(id); setMobileOpen(false); }}
        className={`nav-btn ${page === id ? 'active' : ''}`}
        aria-current={page === id ? 'page' : undefined}
      >
        {children}
      </button>
    );
  }

  return (
    <>
      <header className="topContainer">
        <div className="inner">
          <div className="brand">
            <img
              className="icon"
              src="https://static.wixstatic.com/media/87b01b_c5a5c5c8ddae46feb3ed127aaf36d9c4%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/87b01b_c5a5c5c8ddae46feb3ed127aaf36d9c4%7Emv2.png"
              alt=""
            />
            {/* <h2 className="brand-name">Continental Club</h2> */}
          </div>

          <nav className="navLinks desktopNav">
            <NavLink id="home">Home</NavLink>
            <NavLink id="about">About</NavLink>
            <NavLink id="contact">Contact</NavLink>
          </nav>

          <button
            className="hamburger"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M6 18L18 6" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>

        <div className={`mobileMenu ${mobileOpen ? 'open' : ''}`}>
          <NavLink id="home">Home</NavLink>
          <NavLink id="about">About</NavLink>
          <NavLink id="contact">Contact</NavLink>
        </div>
      </header>

      {page === 'home' && (
        <main className="app mainContent">
          <h1 className="text-2xl">Continental Club - <br/>Exclusivity Redefined</h1>

          {/* <img
            className="img"
            src="https://static.wixstatic.com/media/87b01b_9ed97b24e8f8427091e182b2ae163bfdf000.jpg/v1/fill/w_602,h_320,al_c,q_80,usm_0.33_1.00_0.00,enc_avif,quality_auto/87b01b_9ed97b24e8f8427091e182b2ae163bfdf000.jpg"
            alt="Continental Club"
          /> */}

          {/* <div className="form-container">
            <form className="form" onSubmit={(e) => e.preventDefault()}>
              <label className="label" htmlFor="email">Join our exclusive waitlist:</label>
              <input className="input" type="email" id="email" name="email" placeholder="Enter your email" required />
              <button className="button btn" type="submit">Join Waitlist</button>
            </form>
          </div> */}
        </main>
      )}

      {page === 'about' && <About />}

      {page === 'contact' && <Contact />}
    </>
  );
}