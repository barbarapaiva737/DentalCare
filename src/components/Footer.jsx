import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">

          <div className="footer-brand">
            <div className="logo-icon mb-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"></path><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path><path d="M12 14v4"></path></svg>
            </div>
            <h3>DentalCare Supreme</h3>
            <p>Odontologia estética e de reabilitação focada no bem-estar, saúde integral e excelência técnica.</p>
            <div className="social-links">
              <a href="#">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Navegação</h4>
            <ul>
              <li><a href="#home">Início</a></li>
              <li><a href="#services">Tratamentos</a></li>
              <li><a href="#team">Especialistas</a></li>
              <li><a href="#testimonials">Depoimentos</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contato & Endereço</h4>
            <ul>
              <li>
                <MapPin size={18} className="icon" />
                <span>Av. Paulista, 1000 - Bela Vista<br />São Paulo, SP</span>
              </li>
              <li>
                <Phone size={18} className="icon" />
                <span>(11) 9999-9999 / (11) 3333-3333</span>
              </li>
              <li>
                <Mail size={18} className="icon" />
                <span>contato@dentalcaresupreme.com.br</span>
              </li>
            </ul>
          </div>

          <div className="footer-hours">
            <h4>Horário de Funcionamento</h4>
            <ul>
              <li><span>Seg a Sex:</span> 08:00 - 20:00</li>
              <li><span>Sábado:</span> 08:00 - 14:00</li>
              <li><span>Domingo:</span> Fechado</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} DentalCare Supreme. Todos os direitos reservados. CRO-SP Clínica: 12345</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
