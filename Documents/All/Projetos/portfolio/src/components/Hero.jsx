import React from 'react';

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-minimal">
      <div className="container hero-content-minimal">
        <div className="text-wrapper">
          <h1 className="name-title">
            Allan<br />
            de Sá
          </h1>

          <div className="code-decoration">
            <span className="tag">&lt;div&gt;</span>
            <div className="code-content">
              <span className="tag">&lt;p&gt;</span>
              <span className="code-text">
                Meu portfólio <span className="highlight">profissional!</span>
              </span>
              <span className="tag">&lt;/p&gt;</span>
            </div>
            <span className="tag">&lt;/div&gt;</span>
          </div>
        </div>
      </div>

      <div className="scroll-indicator" onClick={scrollToAbout}>
        <span className="scroll-text">Swipe down</span>
        <div className="arrow-down"></div>
      </div>

      <style>{`
        .hero-minimal {
          min-height: 85vh; /* Use min-height to allow growth */
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          padding-left: 0;
          padding-top: 120px; /* Space for navbar */
          padding-bottom: 4rem; /* Space for scroll indicator */
        }

        .hero-content-minimal {
          display: flex;
          align-items: center;
          width: 95%; /* Match navbar width */
          max-width: 1600px;
          margin: 0 auto;
        }

        .name-title {
          font-family: 'JetBrains Mono', monospace; /* Updated font */
          font-size: 11rem;
          line-height: 0.85;
          font-weight: 700;
          color: #fff;
          margin-bottom: 2.5rem;
          letter-spacing: -4px;
        }

        .code-decoration {
          font-family: 'JetBrains Mono', monospace;
          color: #64748B;
          font-size: 1.4rem;
          margin-left: 1rem;
        }

        .code-content {
          padding-left: 1.5rem;
          margin: 0.5rem 0;
        }

        .tag {
          color: #64748B;
          opacity: 0.7;
        }

        .code-text {
          color: #E2E8F0;
        }

        .highlight {
          color: #fff;
          font-weight: bold;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 3rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          opacity: 0.7;
          transition: opacity 0.3s;
        }

        .scroll-indicator:hover {
          opacity: 1;
        }

        .scroll-text {
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
          letter-spacing: 1px;
        }

        .arrow-down {
          width: 20px;
          height: 20px;
          border-right: 2px solid #fff;
          border-bottom: 2px solid #fff;
          transform: rotate(45deg);
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0) rotate(45deg); }
          40% { transform: translateY(-10px) rotate(45deg); }
          60% { transform: translateY(-5px) rotate(45deg); }
        }

        @media (max-width: 1200px) {
          .name-title {
            font-size: 8rem;
          }
        }

        @media (max-width: 768px) {
          .name-title {
            font-size: 4.5rem;
          }
          
          .hero-minimal {
            padding-left: 0;
            align-items: center;
            text-align: center;
            padding-top: 100px;
          }

          .code-decoration {
            text-align: left;
            display: inline-block;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
