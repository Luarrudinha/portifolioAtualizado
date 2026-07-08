import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'TaskForge',
      description: 'Sistema completo de organização de tarefas e gerenciamento de projetos em grupo.',
      tags: ['React', 'Node.js', 'PostgreSQL'],
      image: '/images/taskforge.png',
      link: 'https://taskesforge.netlify.app/',
      target: '_blank',   
      github: 'https://github.com/Luarrudinha/TaskForge'
    },
    {
      title: 'Super Computador',
      description: 'Aplicação web desenvolvida para apresentar informações sobre um supercomputador satélite, destacando suas principais características, aplicações e importância no processamento de grandes volumes de dados. O projeto foi desenvolvido com foco em uma interface moderna, navegação intuitiva e apresentação organizada do conteúdo, proporcionando uma experiência agradável ao usuário.',
      tags: ['JavaScript', 'React'],
      image: '/images/supercomputador.png',
      link: 'https://supercomputador-satelite.netlify.app/', target: '_blank',
      github: 'https://github.com/Luarrudinha/inpe-personalproject'
    },
    {
      title: 'Star Wars',
      description: 'Aplicação web desenvolvida em React, o projeto permite pesquisar personagens, visualizar detalhes e explorar dados obtidos em tempo real por meio de requisições HTTP. ',  
      tags: ['JavaScript', 'React'],
      image: '/images/starwars.png',
      link: 'https://starwars-projeto.netlify.app/',
      target: '_blank', 
      github: 'https://github.com/Luarrudinha/starwars'
    },
    {
      title: 'Controle Financeiro',
      description: 'Aplicação web para gerenciamento financeiro pessoal, com funcionalidades de categorização de despesas e relatórios. ',
      tags: ['JavaScript', 'React'],
      image: '/images/controlefinanceiro.png',
      link: 'https://lfinancecontroll.netlify.app/',
      target: '_blank', 
      github: 'https://github.com/Luarrudinha/controleFinanceiro'
    },
    {
      title: 'Python Automação',
      description: 'Projeto de automação de tarefas. ',  
      tags: ['Python', 'Automação'],
      image: '/images/python_automação.png',
      target: '_blank', 
      github: 'https://github.com/Luarrudinha/mesclar_pdf'
    }
  ];

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <h2 className="section-title">
          Projetos <span>pessoais</span>
        </h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card glass animate-fade-in" key={index} style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link"><ExternalLink size={24} /></a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link"><FaGithub size={24} /></a>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
