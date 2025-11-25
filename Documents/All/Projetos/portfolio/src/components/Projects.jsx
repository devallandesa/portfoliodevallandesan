import React, { useState, useEffect } from 'react';
import { FaTimes, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

// Import images
import imgAutomation from '../assets/projects/automation.png';
import imgBatchSigner from '../assets/projects/batch_signer.png';
import imgFleet from '../assets/projects/fleet.png';
import imgInventory from '../assets/projects/inventory.png';
import imgSiem from '../assets/projects/siem_dashboard.png';

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="modal-header">
          <img src={project.image} alt={project.title} className="modal-image" />
          <div className="modal-title-container">
            <h3>{project.title}</h3>
            <div className="tags">
              {project.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="star-section">
            <h4>Situação</h4>
            <p>{project.situation}</p>
          </div>
          <div className="star-section">
            <h4>Tarefa</h4>
            <p>{project.task}</p>
          </div>
          <div className="star-section">
            <h4>Ação</h4>
            <p>{project.action}</p>
          </div>
          <div className="star-section result">
            <h4>Resultado</h4>
            <p>{project.result}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectCard = ({ title, image, tags, isActive, onOpenModal }) => (
  <div className={`project-card ${isActive ? 'active' : ''}`}>
    <div className="card-image-container">
      <img src={image} alt={title} className="card-image" />
      <div className="card-overlay"></div>
    </div>

    <div className="card-content">
      <h3>{title}</h3>
      <div className="tags-preview">
        {tags.slice(0, 3).map((tag, index) => (
          <span key={index} className="tag-mini">{tag}</span>
        ))}
        {tags.length > 3 && <span className="tag-mini">+{tags.length - 3}</span>}
      </div>
      <button className="view-more-btn" onClick={onOpenModal}>
        Ver Detalhes
      </button>
    </div>
  </div>
);

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "Automação de Ocorrências de Ponto",
      image: imgAutomation,
      tags: ["Python", "WPPConnect API", "SMTP", "HTML/CSS", "Backend Automation"],
      situation: "A gestão de ocorrências de ponto era manual e lenta, dependendo de comunicação assíncrona ineficiente entre RH, líderes e colaboradores.",
      task: "Automatizar a notificação e o registro de ocorrências de ponto para agilizar a justificativa e o ajuste.",
      action: "Desenvolvi um sistema backend em Python que monitora as ocorrências. Integrei a API WPPConnect para enviar alertas instantâneos via WhatsApp para os líderes e utilizei SMTP para envio de e-mails formais com templates HTML estilizados para líderes e colaboradores.",
      result: "Comunicação imediata de inconsistências, reduzindo drasticamente o tempo de fechamento da folha de ponto e garantindo ciência formal de todas as partes."
    },
    {
      title: "Assinador em Lote e Gestão de Solicitações",
      image: imgBatchSigner,
      tags: ["Python", "Automação Desktop", "Logs", "UX Optimization"],
      situation: "Líderes e RH perdiam horas assinando digitalmente solicitações de ajuste de ponto uma a uma (muitos cliques repetitivos).",
      task: "Criar uma ferramenta para processamento em massa dessas solicitações, melhorando a experiência do usuário e a eficiência operacional.",
      action: "Criei uma aplicação em Python que permite a visualização, aprovação ou reprovação em lote de solicitações. Implementei uma funcionalidade de 'Selecionar Todos' para assinatura em massa e um sistema de Report Bug integrado que captura logs automaticamente e envia para a equipe de dev.",
      result: "Eliminação de trabalho manual repetitivo, transformando horas de cliques em segundos de processamento, com alta confiabilidade e canal direto de feedback de erros."
    },
    {
      title: "Sistema de Gestão de Frotas",
      image: imgFleet,
      tags: ["React", "Python", "Google Maps API", "RBAC", "Real-time"],
      situation: "A gestão logística precisava de controle em tempo real sobre rotas e atribuição de veículos, mas faltava visualização geográfica.",
      task: "Criar um app para monitoramento de rotas e gestão de ativos (carros/motoristas) com visualização em mapa.",
      action: "Desenvolvi uma solução Full-Stack integrada à Google Maps API. O sistema captura coordenadas para traçar rotas automaticamente no frontend. Implementei controle de acesso onde gestores administram unidades e veículos, enquanto motoristas apenas visualizam e iniciam suas rotas.",
      result: "Otimização do controle de frota e visualização geográfica precisa das operações em tempo real, facilitando a tomada de decisão."
    },
    {
      title: "SmartInventory - Controle de Estoque",
      image: imgInventory,
      tags: ["React", "Django REST", "Recharts", "JWT", "Fullstack"],
      situation: "Empresas de varejo sofriam com inconsistências de estoque e falta de previsão de demanda devido a controles manuais.",
      task: "Desenvolver um sistema centralizado para gestão de inventário com dashboards analíticos e alertas.",
      action: "Construí uma aplicação SPA com React e Django REST Framework. Implementei autenticação JWT segura, gráficos interativos com Recharts para análise de fluxo de entrada/saída e alertas automáticos de estoque baixo.",
      result: "Redução de 30% em perdas de estoque e melhor planejamento de compras baseado em dados confiáveis."
    },
    {
      title: "Python SIEM - Monitoramento e Resposta a Incidentes",
      image: imgSiem,
      tags: ["Python", "Backend", "WPPConnect API", "Automation", "Error Handling"],
      situation: "Aplicações críticas falhavam silenciosamente ou demoravam para executar, sem visibilidade da causa raiz.",
      task: "Criar um sistema de monitoramento robusto que detecte falhas, tome ações corretivas e gere relatórios detalhados.",
      action: "Desenvolvi um SIEM backend em Python que monitora a execução. Em caso de erros críticos, desliga a aplicação e gera relatório completo. Para lentidão, sugere otimizações. Integração com WPPConnect e Email.",
      result: "Redução drástica no tempo de downtime e diagnóstico, com notificações proativas e relatórios detalhados."
    }
  ];

  useEffect(() => {
    if (selectedProject) return; // Pause auto-slide when modal is open

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [projects.length, currentIndex, selectedProject]);

  const goToProject = (index) => {
    setCurrentIndex(index);
  };

  const nextProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projetos em Destaque</h2>

        <div className="carousel-container">
          <button className="nav-btn prev" onClick={prevProject} aria-label="Projeto anterior">
            &#10094;
          </button>

          <div className="carousel-track-container">
            <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <ProjectCard
                    {...project}
                    isActive={index === currentIndex}
                    onOpenModal={() => setSelectedProject(project)}
                  />
                </div>
              ))}
            </div>
          </div>

          <button className="nav-btn next" onClick={nextProject} aria-label="Próximo projeto">
            &#10095;
          </button>

          <div className="carousel-indicators">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToProject(index)}
                aria-label={`Ver projeto ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <style>{`
        .carousel-container {
          position: relative;
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
        }

        .carousel-track-container {
          overflow: hidden;
          width: 100%;
          max-width: 800px; /* Reduced width for better card focus */
          border-radius: 20px;
          position: relative;
          margin: 0 10px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.3);
        }
        
        .carousel-track {
          display: flex;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
          width: 100%;
        }
        
        .carousel-slide {
          min-width: 100%;
          padding: 0;
        }

        .project-card {
          background: var(--color-card-bg);
          border: 1px solid var(--color-card-border);
          border-radius: 20px;
          overflow: hidden;
          position: relative;
          height: 500px; /* Fixed height */
          display: flex;
          flex-direction: column;
        }

        .card-image-container {
            height: 60%;
            width: 100%;
            position: relative;
            overflow: hidden;
        }

        .card-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.5s ease;
        }

        .project-card:hover .card-image {
            transform: scale(1.05);
        }

        .card-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(to bottom, transparent 0%, rgba(15, 23, 42, 0.9) 100%);
        }

        .card-content {
            padding: 2rem;
            height: 40%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            background: rgba(15, 23, 42, 0.6);
            backdrop-filter: blur(10px);
        }

        .card-content h3 {
            font-size: 1.8rem;
            color: #fff;
            margin: 0;
            font-family: 'JetBrains Mono', monospace;
        }

        .tags-preview {
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
        }

        .tag-mini {
            font-size: 0.75rem;
            background: rgba(56, 189, 248, 0.1);
            color: var(--color-primary);
            padding: 0.25rem 0.75rem;
            border-radius: 12px;
            border: 1px solid rgba(56, 189, 248, 0.2);
        }

        .view-more-btn {
            background: var(--color-primary);
            color: #0F172A;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 8px;
            font-family: 'JetBrains Mono', monospace;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 1px;
            align-self: flex-start;
        }

        .view-more-btn:hover {
            background: var(--color-accent);
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(45, 212, 191, 0.3);
        }

        /* Modal Styles */
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            backdrop-filter: blur(8px);
            z-index: 1000;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 2rem;
        }

        .modal-content {
            background: #1E293B;
            width: 100%;
            max-width: 900px;
            max-height: 90vh;
            border-radius: 24px;
            border: 1px solid var(--color-card-border);
            overflow-y: auto;
            position: relative;
            animation: modalFadeIn 0.3s ease;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        }

        @keyframes modalFadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }

        .close-btn {
            position: absolute;
            top: 1.5rem;
            right: 1.5rem;
            background: rgba(255, 255, 255, 0.1);
            border: none;
            color: #fff;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s;
            z-index: 10;
        }

        .close-btn:hover {
            background: rgba(255, 255, 255, 0.2);
        }

        .modal-header {
            position: relative;
            height: 300px;
        }

        .modal-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            mask-image: linear-gradient(to bottom, black 50%, transparent 100%);
        }

        .modal-title-container {
            position: absolute;
            bottom: 2rem;
            left: 2rem;
            right: 2rem;
        }

        .modal-title-container h3 {
            font-size: 2.5rem;
            color: #fff;
            margin-bottom: 1rem;
            font-family: 'JetBrains Mono', monospace;
            text-shadow: 0 2px 4px rgba(0,0,0,0.5);
        }

        .modal-body {
            padding: 2rem 3rem 3rem;
        }

        .star-section {
            margin-bottom: 2rem;
        }

        .star-section h4 {
            color: var(--color-primary);
            font-size: 1.1rem;
            margin-bottom: 0.5rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            border-left: 3px solid var(--color-primary);
            padding-left: 1rem;
        }

        .star-section p {
            color: #CBD5E1;
            line-height: 1.8;
            font-size: 1.05rem;
            padding-left: 1.2rem;
        }

        .star-section.result {
            background: rgba(16, 185, 129, 0.05);
            padding: 1.5rem;
            border-radius: 12px;
            border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .star-section.result h4 {
            color: #10B981;
            border-color: #10B981;
            padding-left: 0;
            border-left: none;
            margin-bottom: 1rem;
        }

        .star-section.result p {
            padding-left: 0;
            color: #E2E8F0;
        }

        .nav-btn {
          background: rgba(15, 23, 42, 0.8);
          color: var(--color-primary);
          border: 1px solid var(--color-card-border);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          font-size: 1.5rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 10;
        }

        .nav-btn:hover {
          background: var(--color-primary);
          color: white;
          transform: scale(1.1);
          box-shadow: 0 0 20px rgba(56, 189, 248, 0.4);
        }

        .carousel-indicators {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: 2rem;
          width: 100%;
          order: 2;
        }

        .indicator {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .indicator.active {
          background: var(--color-primary);
          transform: scale(1.3);
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.5);
        }

        @media (max-width: 768px) {
            .project-card {
                height: 450px;
            }
            
            .card-content h3 {
                font-size: 1.4rem;
            }

            .modal-content {
                margin: 1rem;
                max-height: 85vh;
            }

            .modal-header {
                height: 200px;
            }

            .modal-title-container h3 {
                font-size: 1.5rem;
            }

            .modal-body {
                padding: 1.5rem;
            }
            .modal-body {
                padding: 1.5rem;
            }
        }

        .section-title {
            font-family: 'JetBrains Mono', monospace;
            font-size: 3.5rem;
            color: #fff;
            margin-bottom: 3rem;
            text-align: center;
        }

        @media (max-width: 768px) {
            .section-title {
                font-size: 2.5rem;
            }
        }
      `}</style>
    </section>
  );
};

export default Projects;
