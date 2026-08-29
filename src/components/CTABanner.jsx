import React from 'react';
import { Calendar, Phone } from 'lucide-react';

const CTABanner = ({ onOpenModal }) => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-banner">
          
          <div className="cta-content">
            <h2>Um Sorriso Mais Radiante Começa Aqui.</h2>
            <p>
              Agende sua avaliação hoje e dê o primeiro passo para o sorriso que você sempre sonhou, com a segurança de estar nas melhores mãos.
            </p>
          </div>
          
          <div className="cta-actions">
            <button className="btn btn-primary" onClick={onOpenModal}>
              <Calendar size={18} />
              Agendar Avaliação
            </button>
            <a href="tel:+5511999999999" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}>
              <Phone size={18} />
              (11) 9999-9999
            </a>
          </div>

          <div className="glow-effect"></div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
