import React, { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/luanaarrudasabara06@gmail.com", {
        method: "POST",
        headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' }); // limpa o form
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <div className="contact-wrapper glass animate-fade-in">
          <div className="contact-info">
            <h2 className="contact-title">Tem um projeto <br/><span>em mente?</span></h2>
            <p className="contact-description">
              Estou sempre aberto a discutir novas oportunidades de produto, parcerias ou desenvolvimento de software sob medida. Vamos construir algo incrível juntos.
            </p>
            
            <div className="contact-details">
              <div className="contact-item">
                <Mail className="contact-icon" />
                <span>luanaarrudasabara06@gmail.com</span>
              </div>
              <div className="contact-item">
                <MapPin className="contact-icon" />
                <span>Lorena, SP - Brasil (Remoto)</span>
              </div>
            </div>

            <div className="social-links">
              <a href="https://www.linkedin.com/in/luana-arruda-635570268/" target="_blank" rel="noopener noreferrer" className="social-link"><FaLinkedin size={24} /></a>
              <a href="https://github.com/Luarrudinha" target="_blank" rel="noopener noreferrer" className="social-link"><FaGithub size={24} /></a>
              <a href="https://www.instagram.com/luana_arrudinha/" target="_blank" rel="noopener noreferrer" className="social-link"><FaInstagram size={24} /></a>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nome</label>
                <input type="text" id="name" value={formData.name} onChange={handleChange} placeholder="Como devo te chamar?" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">E-mail</label>
                <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="seu@email.com" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Mensagem</label>
                <textarea id="message" value={formData.message} onChange={handleChange} rows="5" placeholder="Conte-me mais sobre o seu projeto..." required></textarea>
              </div>
              <button type="submit" className="btn btn-primary submit-btn" disabled={status === 'sending'}>
                {status === 'sending' ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
              {status === 'success' && <p style={{color: '#4ade80', marginTop: '1rem', textAlign: 'center'}}>Mensagem enviada com sucesso!</p>}
              {status === 'error' && <p style={{color: '#F72585', marginTop: '1rem', textAlign: 'center'}}>Ocorreu um erro. Tente novamente.</p>}
            </form>
          </div>
        </div>
      </div>
      
      <footer className="footer">
        <div className="container footer-content">
          <p>© {new Date().getFullYear()} Luana Arruda. Todos os direitos reservados.</p>
          <p className="made-with">Feito com 💜 e React</p>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
