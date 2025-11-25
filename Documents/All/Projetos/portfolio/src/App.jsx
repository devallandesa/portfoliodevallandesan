import React, { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ParticlesBackground from './components/ParticlesBackground';

function App() {
  const [activeView, setActiveView] = useState('home');
  const [showCV, setShowCV] = useState(false);

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return (
          <>
            <Hero />
            <About showCV={showCV} setShowCV={setShowCV} />
          </>
        );
      case 'projects':
        return <Projects />;
      case 'skills':
        return <Skills />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="app">
      <ParticlesBackground />

      {!showCV && (
        <nav className="navbar">
          <div className="container nav-container">
            <div className="logo" onClick={() => setActiveView('home')}>
              <span className="logo-icon">A</span>
            </div>
            <ul className="nav-links">
              <li>
                <button
                  className={`nav-link ${activeView === 'home' ? 'active' : ''}`}
                  onClick={() => setActiveView('home')}
                >
                  HOME
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${activeView === 'projects' ? 'active' : ''}`}
                  onClick={() => setActiveView('projects')}
                >
                  PROJETOS
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${activeView === 'skills' ? 'active' : ''}`}
                  onClick={() => setActiveView('skills')}
                >
                  HABILIDADES
                </button>
              </li>
              <li>
                <button
                  className={`nav-link ${activeView === 'contact' ? 'active' : ''}`}
                  onClick={() => setActiveView('contact')}
                >
                  CONTATOS
                </button>
              </li>
            </ul>
          </div>
        </nav>
      )}

      <main className="main-content">
        {renderView()}
      </main>

      {activeView !== 'home' && (
        <footer className="footer-minimal">
          <p>&copy; {new Date().getFullYear()} Allan de Sá</p>
        </footer>
      )}

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          padding: 2rem 0;
          z-index: 1000;
          background: transparent; /* Minimalist */
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 95%;
          max-width: 1600px; /* Wider constraint */
          margin: 0 auto;
        }

        .logo {
          cursor: pointer;
          font-weight: 900;
          font-size: 2rem;
          color: #fff;
        }

        .nav-links {
          display: flex;
          gap: 3.5rem;
          list-style: none;
        }

        .nav-link {
          background: none;
          border: none;
          color: #94A3B8;
          font-family: 'JetBrains Mono', monospace;
          font-size: 1.1rem;
          font-weight: 600;
          letter-spacing: 1px;
          cursor: pointer;
          text-transform: uppercase;
          transition: color 0.3s ease;
          position: relative;
        }

        .nav-link:hover, .nav-link.active {
          color: #fff;
        }

        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 100%;
          height: 2px;
          background: #fff;
        }

        .main-content {
          padding-top: 0; /* Hero takes full screen */
          min-height: 100vh;
        }

        .footer-minimal {
          text-align: center;
          padding: 2rem;
          color: #64748B;
          font-size: 0.8rem;
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none; /* Mobile menu needed later */
          }
        }
      `}</style>
    </div>
  );
}

export default App;
