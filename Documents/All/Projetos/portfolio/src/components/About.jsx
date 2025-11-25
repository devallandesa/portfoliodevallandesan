import React, { useState } from 'react';
import setupImg from '../assets/setup.png';

const About = ({ showCV, setShowCV }) => {

  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        <div className="about-text">
          <h2 className="section-title-left">
            <span className="arrow">→</span> Sobre mim:
          </h2>

          <div className="text-content">
            <p>
              Olá, sou <strong>Allan de Sá</strong>, Desenvolvedor Full-Stack com foco em <span className="highlight">eficiência operacional</span> e automação de processos. Minha trajetória é marcada pelo desenvolvimento de soluções que transformam tarefas manuais e complexas em fluxos digitais ágeis e confiáveis.
            </p>

            <p>
              Tenho sólida experiência na construção de aplicações robustas utilizando <span className="highlight">React</span> para interfaces modernas e <span className="highlight">Python</span> para backends de alta performance. Liderei o desenvolvimento de sistemas críticos, como ferramentas de gestão de frotas e automação de ponto, impactando diretamente a produtividade das equipes.
            </p>

            <p>
              Minha expertise técnica inclui a integração de APIs complexas (Google Maps, WPPConnect), arquitetura de microsserviços e containerização com <span className="highlight">Docker</span>. Busco sempre aplicar as melhores práticas de engenharia de software para entregar código limpo, escalável e de fácil manutenção.
            </p>

            <p>
              Mais do que escrever código, meu objetivo é resolver problemas de negócio através da tecnologia. Estou pronto para atuar em projetos desafiadores que exijam visão estratégica e execução técnica de alto nível.
            </p>
          </div>

          <button className="btn-cv" onClick={() => setShowCV(true)}>
            Visualizar CV
          </button>
        </div>

        <div className="about-image">
          <img src={setupImg} alt="Setup de Desenvolvimento" />
        </div>
      </div>

      {showCV && (
        <div className="modal-overlay" onClick={() => setShowCV(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <button className="close-btn" onClick={() => setShowCV(false)}>×</button>
            </div>
            <iframe src="/cv.pdf" title="CV Allan de Sá" className="cv-frame"></iframe>
          </div>
        </div>
      )}

      <style>{`
        .about-section {
          min-height: auto;
          display: flex;
          align-items: center;
          padding: 15rem 0 4rem 0; /* Significantly increased top padding */
          background: transparent;
          position: relative;
          z-index: 10; /* Ensure it's above Hero if overlap occurs */
        }

        .about-container {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .section-title-left {
          font-size: 3.5rem;
          color: var(--color-primary);
          margin-bottom: 2.5rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          font-family: 'JetBrains Mono', monospace;
          font-weight: 700;
        }

        .arrow {
          font-size: 3rem;
        }

        .text-content p {
          margin-bottom: 2rem;
          font-size: 1.25rem;
          line-height: 1.8;
          color: #CBD5E1;
          text-align: justify;
        }

        .highlight {
          color: var(--color-secondary);
          font-weight: 600;
        }

        strong {
          color: #fff;
          font-weight: 700;
        }

        .btn-cv {
          margin-top: 1rem;
          background: linear-gradient(135deg, var(--color-primary), #4f46e5);
          color: white;
          border: none;
          padding: 0.8rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          font-size: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
        }

        .btn-cv:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
        }

        .about-image {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .about-image img {
          width: 100%;
          height: auto;
          display: block;
          transition: transform 0.5s ease;
        }

        .about-image:hover img {
          transform: scale(1.05);
        }

        /* Modal Styles */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2000;
          backdrop-filter: blur(5px);
          animation: fadeIn 0.3s ease;
        }

        .modal-content {
          width: 90%;
          max-width: 1000px;
          height: 90vh;
          background: #1E293B;
          border-radius: 12px;
          position: relative;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          justify-content: flex-end;
          padding: 0.5rem 1rem;
          background: #0f172a;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .close-btn {
          background: none;
          border: none;
          color: #fff;
          font-size: 2rem;
          cursor: pointer;
          transition: color 0.2s;
          line-height: 1;
          padding: 0 0.5rem;
        }

        .close-btn:hover {
          color: var(--color-primary);
        }

        .cv-frame {
          width: 100%;
          flex: 1;
          border: none;
          background: #fff;
        }

        @media (max-width: 900px) {
          .about-container {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .about-image {
            order: -1; /* Image on top for mobile */
            max-width: 500px;
            margin: 0 auto;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
