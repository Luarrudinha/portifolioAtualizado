import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      <div className="container hero-content animate-fade-in">
        <div className="hero-text">
          <h2 className="greeting">Olá, eu sou <span>Luana Arruda</span></h2>
          <h1 className="hero-title">
            Desenvolvedora <br />
            <span className="gradient-text">Full Stack</span>
          </h1>
          <p className="hero-description">
            Transformando ideias complexas em experiências digitais intuitivas, elegantes e de alto impacto.
          </p>
          
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Ver Projetos <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              Baixar CV <Download size={18} />
            </a>
          </div>
        </div>
        
        <div className="hero-image-container">
          <div className="hero-image glass">
            {/* Placeholder for Profile Picture */}
            <div className="placeholder-avatar">
              <span className="initials">LA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
