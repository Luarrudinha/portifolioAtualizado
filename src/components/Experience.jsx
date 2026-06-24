import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      company: 'Tech Solutions Inc.',
      role: 'Desenvolvedora Inicia',
      period: '2022 - Presente',
      description: 'Liderança técnica em projetos de alta escala, arquitetura de microserviços e mentoria da equipe.'
    },
    {
      company: 'Inovação Digital',
      role: 'Desenvolvedor Pleno',
      period: '2019 - 2022',
      description: 'Desenvolvimento de aplicações web complexas utilizando React e Node.js. Implementação de CI/CD.'
    },
    {
      company: 'Agência Criativa',
      role: 'Desenvolvedor Júnior',
      period: '2017 - 2019',
      description: 'Criação de landing pages, e-commerces e integração com APIs RESTful.'
    }
  ];

  return (
    <section className="section experience" id="experience">
      <div className="container">
        <h2 className="section-title">
          Uma trajetória contínua em <br/><span>desenvolvimento de software</span>
        </h2>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div className="timeline-item" key={index}>
              <div className="timeline-dot"></div>
              <div className="timeline-content glass animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="timeline-header">
                  <h3>{exp.company}</h3>
                  <span className="timeline-period">{exp.period}</span>
                </div>
                <h4 className="timeline-role">{exp.role}</h4>
                <p className="timeline-description">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
