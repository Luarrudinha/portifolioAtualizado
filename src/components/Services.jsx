import React from 'react';
import { Code2, Smartphone, Terminal, Rocket, Monitor, Cog } from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: 'Desenvolvimento Full Stack',
      icon: <Code2 size={40} />,
      description: 'Criação de sistemas completos, desde a interface de usuário intuitiva até a arquitetura de backend.'
    },
    {
      title: 'APIs & Integrações',
      icon: <Terminal size={40} />,
      description: 'Desenvolvimento de APIs robustas para integrar sistemas diversos e banco de dados.'
    }
  ];

  return (
    <section className="section services" id="services">
      <div className="container">
        <h2 className="section-title">
          Engenharia que <br/><span>vai além do código</span>
        </h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card glass animate-fade-in" key={index} style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
