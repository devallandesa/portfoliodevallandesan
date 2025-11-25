import React from 'react';
import {
    FaPython, FaReact, FaHtml5, FaCss3Alt, FaDocker, FaLinux, FaGitAlt, FaGithub,
    FaCode, FaDatabase, FaChartBar, FaCalculator, FaJs, FaCss3, FaSync, FaRobot,
    FaChartPie, FaServer, FaBolt
} from 'react-icons/fa';

const SkillTable = ({ title, skills }) => (
    <div className="skill-table-container">
        <table className="skill-table">
            <thead>
                <tr>
                    <th colSpan="2">{title}</th>
                </tr>
            </thead>
            <tbody>
                {skills.map((skill, index) => (
                    <tr key={index}>
                        <td className="icon-cell">{skill.icon}</td>
                        <td className="name-cell">{skill.name}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const Skills = () => {
    const categories = [
        {
            title: "Backend & Dados",
            skills: [
                { name: "Python", icon: <FaPython color="#3776AB" /> },
                { name: "Django", icon: <FaPython color="#092E20" /> },
                { name: "Flask", icon: <FaPython color="#fff" /> },
                { name: "PostgreSQL", icon: <FaDatabase color="#4169E1" /> },
                { name: "MySQL", icon: <FaDatabase color="#4479A1" /> },
                { name: "Pandas", icon: <FaChartBar color="#150458" /> },
                { name: "NumPy", icon: <FaCalculator color="#013243" /> }
            ]
        },
        {
            title: "Frontend",
            skills: [
                { name: "React.js", icon: <FaReact color="#61DAFB" /> },
                { name: "JavaScript (ES6+)", icon: <FaJs color="#F7DF1E" /> },
                { name: "HTML5", icon: <FaHtml5 color="#E34F26" /> },
                { name: "CSS3", icon: <FaCss3Alt color="#1572B6" /> },
                { name: "Tailwind CSS", icon: <FaCss3 color="#06B6D4" /> }
            ]
        },
        {
            title: "DevOps & Infra",
            skills: [
                { name: "Docker", icon: <FaDocker color="#2496ED" /> },
                { name: "Linux", icon: <FaLinux color="#FCC624" /> },
                { name: "Git", icon: <FaGitAlt color="#F05032" /> },
                { name: "GitHub", icon: <FaGithub color="#fff" /> },
                { name: "CI/CD Basics", icon: <FaSync color="#007ACC" /> }
            ]
        },
        {
            title: "Ferramentas",
            skills: [
                { name: "Selenium", icon: <FaRobot color="#43B02A" /> },
                { name: "Power BI", icon: <FaChartPie color="#F2C811" /> },
                { name: "API REST", icon: <FaServer color="#fff" /> },
                { name: "FastAPI", icon: <FaBolt color="#009688" /> },
                { name: "VS Code", icon: <FaCode color="#007ACC" /> }
            ]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <h2 className="section-title">Habilidades Técnicas</h2>
                <div className="skills-grid">
                    {categories.map((cat, index) => (
                        <SkillTable key={index} {...cat} />
                    ))}
                </div>
            </div>

            <style>{`
        .skills-section {
            min-height: 100vh;
            display: flex;
            align-items: center;
            padding: 4rem 0;
            background: transparent;
        }

        .section-title {
            font-family: 'JetBrains Mono', monospace;
            font-size: 3.5rem;
            color: #fff;
            margin-bottom: 3rem;
            text-align: center;
        }

        .skills-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr); /* 4 columns side-by-side */
            gap: 1.5rem; /* Slightly reduced gap to fit */
            padding: 0 1rem;
            max-width: 1800px; /* Increased width */
            margin: 0 auto;
        }

        @media (max-width: 1400px) {
            .skills-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media (max-width: 768px) {
            .skills-grid {
                grid-template-columns: 1fr;
            }
            
            .section-title {
                font-size: 2.5rem;
            }
        }

        .skill-table-container {
            background: rgba(30, 41, 59, 0.4);
            border: 1px solid rgba(148, 163, 184, 0.1);
            border-radius: 16px;
            overflow: hidden;
            backdrop-filter: blur(10px);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .skill-table-container:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
            border-color: rgba(148, 163, 184, 0.3);
        }

        .skill-table {
            width: 100%;
            border-collapse: collapse;
        }

        .skill-table thead th {
            background: rgba(15, 23, 42, 0.8);
            color: var(--color-secondary);
            padding: 1.5rem;
            text-align: left;
            font-family: 'JetBrains Mono', monospace;
            font-size: 1.5rem;
            border-bottom: 1px solid rgba(148, 163, 184, 0.1);
        }

        .skill-table tbody tr {
            border-bottom: 1px solid rgba(148, 163, 184, 0.05);
            transition: background 0.2s;
        }

        .skill-table tbody tr:last-child {
            border-bottom: none;
        }

        .skill-table tbody tr:hover {
            background: rgba(255, 255, 255, 0.03);
        }

        .icon-cell {
            padding: 1rem 0 1rem 1.5rem;
            width: 50px;
            font-size: 1.5rem;
            vertical-align: middle;
        }

        .name-cell {
            padding: 1rem 1.5rem 1rem 0.5rem;
            color: #CBD5E1;
            font-size: 1.1rem;
            font-weight: 500;
        }

        @media (max-width: 768px) {
            .skills-grid {
                grid-template-columns: 1fr;
            }
            
            .section-title {
                font-size: 2.5rem;
            }
        }
      `}</style>
        </section>
    );
};

export default Skills;
