import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="section about" id="about">
      <div className="container">
        <h2 className="section-title">
          Desenvolvedora iniciante, <br/><span>apaixonada por tecnologia</span>
        </h2>
        
        <div className="about-content glass animate-fade-in">
          <div className="about-text">
            <p>
              Sou estudante iniciante em programação e estou dando meus primeiros passos no mundo da tecnologia
            </p>
            <p>
              Atualmente tenho aprendido e trabalhado com React, JavaScript, Typescript, Next, Docker, etc, e estou sempre buscando praticar com pequenos projetos para desenvolver minhas habilidades.
            </p>
            <p>
              Meu objetivo é evoluir constantemente, entendendo cada vez mais sobre lógica de programação e criação de aplicações úteis e criativas.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
