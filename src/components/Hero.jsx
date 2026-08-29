import React from 'react';
import { ArrowRight } from 'lucide-react';
import heroArt from '../assets/images/hero_dental_art_1788020767760.jpg';

const Hero = ({ onOpenModal }) => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        
        <div className="hero-content">
          <div className="badge">Excelência em Odontologia</div>
          <h1 className="hero-title">
            Arte & Ciência em <br/>
            <span>Odontologia Integrada</span>
          </h1>
          <p className="hero-subtitle">
            Cada sorriso representa uma história de confiança restaurada. 
            Nossa equipe de especialistas utiliza tecnologia de ponta para 
            oferecer tratamentos indolores, rápidos e esteticamente perfeitos.
          </p>
          
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onOpenModal}>
              Agendar Avaliação
            </button>
            <a href="#services" className="btn btn-outline">
              Ver Tratamentos <ArrowRight size={18} />
            </a>
          </div>
          
          <div className="hero-stats-mini">
            <div className="stat-item">
              <span className="stat-num">15k+</span>
              <span className="stat-label">Sorrisos<br/>Transformados</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">98%</span>
              <span className="stat-label">Índice de<br/>Satisfação</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">12+</span>
              <span className="stat-label">Anos de<br/>Tradição</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrapper">
            <img src={heroArt} alt="Conceito Odontológico 3D Premium" className="hero-img" />
            <div className="floating-card top-right">
              <span className="icon">✨</span>
              <div className="text">
                <strong>Estética Avançada</strong>
                <span>Lentes ultrafinas</span>
              </div>
            </div>
            <div className="floating-card bottom-left">
              <span className="icon">🔩</span>
              <div className="text">
                <strong>Implantes Guiados</strong>
                <span>Recuperação rápida</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
