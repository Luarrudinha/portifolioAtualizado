import React from 'react';
import { Layout, Server, Database, Cloud } from 'lucide-react';
import './Stack.css';

const Stack = () => {
  const stackCategories = [
    {
      title: 'Front-end',
      icon: <Layout size={32} />,
      skills: ['Javascript', 'React JS', 'TypeScript']
    },
    {
      title: 'Back-end & Database',
      icon: <Server size={32} />,
      skills: ['Node.js', 'SQL']
    },
    {
      title: 'DevOps & OS',
      icon: <Cloud size={32} />,
      skills: ['Docker', 'Linux', 'Nginx']
    }
  ];

  return (
    <section className="section stack" id="stack">
      <div className="container">
        <h2 className="section-title">
          Linguagens <br/><span>dominantes</span>
        </h2>
        
        <div className="stack-grid">
          {stackCategories.map((category, index) => (
            <div className="stack-card glass animate-fade-in" key={index} style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="stack-header">
                <div className="stack-icon">{category.icon}</div>
                <h3 className="stack-title">{category.title}</h3>
              </div>
              <ul className="stack-list">
                {category.skills.map((skill, i) => (
                  <li key={i} className="stack-item">
                    <span className="bullet"></span> {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stack;
