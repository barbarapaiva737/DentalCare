import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X } from 'lucide-react';

const Navbar = ({ onOpenModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        <div className="navbar-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"></path><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"></path><path d="M12 14v4"></path></svg>
          </div>
          <span className="logo-text">DentalCare <strong>Supreme</strong></span>
        </div>

        <nav className={`navbar-links ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={() => setMobileMenuOpen(false)}>Início</a>
          <a href="#services" onClick={() => setMobileMenuOpen(false)}>Tratamentos</a>
          <a href="#team" onClick={() => setMobileMenuOpen(false)}>Corpo Clínico</a>
          <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Depoimentos</a>
        </nav>

        <div className="navbar-actions">
          <a href="tel:+5511999999999" className="phone-link">
            <Phone size={18} />
            <span>(11) 9999-9999</span>
          </a>
          <button className="btn btn-primary" onClick={onOpenModal}>
            <Calendar size={18} />
            Agendar
          </button>
          
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
