import React, { useState, useEffect } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaYoutube } from 'react-icons/fa';

const Contact = () => {
    const [showToast, setShowToast] = useState(false);

    useEffect(() => {
        if (showToast) {
            const timer = setTimeout(() => {
                setShowToast(false);
            }, 7000);
            return () => clearTimeout(timer);
        }
    }, [showToast]);

    const handleEmailClick = (e) => {
        e.preventDefault();
        navigator.clipboard.writeText("allanvcsaa@gmail.com");
        setShowToast(true);
    };

    const contacts = [
        {
            name: "LinkedIn",
            icon: <FaLinkedin />,
            link: "https://www.linkedin.com/in/allan-victor-cavalcanti-de-s%C3%A1-a17801261/",
            color: "#0077B5"
        },
        {
            name: "GitHub",
            icon: <FaGithub />,
            link: "https://github.com/devallandesa",
            color: "#fff"
        },
        {
            name: "Email",
            icon: <FaEnvelope />,
            link: "#",
            action: handleEmailClick,
            color: "#EA4335"
        },
        {
            name: "YouTube",
            icon: <FaYoutube />,
            link: "https://www.youtube.com/@devallandes%C3%A1",
            color: "#FF0000"
        }
    ];

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <h2 className="section-title">Contatos</h2>
                <div className="contact-grid">
                    {contacts.map((contact, index) => (
                        <a
                            key={index}
                            href={contact.link}
                            target={contact.action ? undefined : "_blank"}
                            rel={contact.action ? undefined : "noopener noreferrer"}
                            onClick={contact.action}
                            className="contact-card"
                            style={{ '--hover-color': contact.color }}
                        >
                            <div className="icon-wrapper" style={{ color: contact.color }}>
                                {contact.icon}
                            </div>
                            <h3>{contact.name}</h3>
                        </a>
                    ))}
                </div>

                {showToast && (
                    <div className="toast-container">
                        <div className="toast-content">
                            <span className="toast-icon">✓</span>
                            <span>Email copiado com sucesso!</span>
                        </div>
                        <div className="toast-progress"></div>
                    </div>
                )}
            </div>


            <style>{`
                .contact-section {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 4rem 0;
                }

                .section-title {
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 3.5rem;
                    color: #fff;
                    margin-bottom: 4rem;
                    text-align: center;
                }

                .contact-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 2rem;
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 1rem;
                }

                .contact-card {
                    background: rgba(30, 41, 59, 0.4);
                    border: 1px solid rgba(148, 163, 184, 0.1);
                    border-radius: 16px;
                    padding: 3rem 2rem;
                    text-align: center;
                    text-decoration: none;
                    transition: all 0.3s ease;
                    backdrop-filter: blur(10px);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 1.5rem;
                }

                .contact-card:hover {
                    transform: translateY(-10px);
                    border-color: var(--hover-color);
                    box-shadow: 0 10px 30px -10px var(--hover-color);
                }

                .icon-wrapper {
                    font-size: 4rem;
                    transition: transform 0.3s ease;
                }

                .contact-card:hover .icon-wrapper {
                    transform: scale(1.1);
                }

                .contact-card h3 {
                    color: #CBD5E1;
                    font-family: 'JetBrains Mono', monospace;
                    font-size: 1.5rem;
                    margin: 0;
                }

                .contact-card:hover h3 {
                    color: #fff;
                }

                @media (max-width: 768px) {
                    .section-title {
                        font-size: 2.5rem;
                    }
                    
                    .contact-grid {
                        grid-template-columns: 1fr;
                    }
                }

                .toast-container {
                    position: fixed;
                    bottom: 2rem;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(15, 23, 42, 0.9);
                    border: 1px solid rgba(34, 197, 94, 0.3);
                    border-radius: 12px;
                    padding: 1rem 2rem;
                    backdrop-filter: blur(10px);
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                    z-index: 2000;
                    overflow: hidden;
                    animation: slideUp 0.3s ease-out;
                }

                .toast-content {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    color: #fff;
                    font-family: 'JetBrains Mono', monospace;
                    margin-bottom: 0.5rem;
                }

                .toast-icon {
                    color: #22c55e;
                    font-weight: bold;
                }

                .toast-progress {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    height: 3px;
                    background: #22c55e;
                    width: 100%;
                    animation: progress 7s linear forwards;
                }

                @keyframes slideUp {
                    from { transform: translate(-50%, 20px); opacity: 0; }
                    to { transform: translate(-50%, 0); opacity: 1; }
                }

                @keyframes progress {
                    from { width: 100%; }
                    to { width: 0%; }
                }
            `}</style>
        </section >
    );
};

export default Contact;
