import React from 'react';
import { services } from '../data/services';
import { ArrowRight } from 'lucide-react';

const Services = ({ onOpenModal }) => {
  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-header text-center">
          <div className="badge">Nossas Especialidades</div>
          <h2 className="section-title">Soluções Completas para o Seu Sorriso</h2>
          <p className="section-subtitle">
            Aliamos ciência, arte e tecnologia de ponta para proporcionar tratamentos 
            odontológicos de classe mundial em um ambiente de extremo conforto.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-icon-wrapper">
                <service.icon size={28} />
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <button className="service-link" onClick={onOpenModal}>
                Saber mais <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
