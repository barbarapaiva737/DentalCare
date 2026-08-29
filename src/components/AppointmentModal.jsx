import React, { useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { dentists } from '../data/dentists';
import { services } from '../data/services';

const AppointmentModal = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    dentist: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setStep(2); // Show success message
  };

  const handleReset = () => {
    setStep(1);
    setFormData({ name: '', phone: '', service: '', dentist: '' });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close" onClick={handleReset}>
          <X size={24} />
        </button>
        
        {step === 1 ? (
          <>
            <div className="modal-header">
              <h3>Agendar Avaliação</h3>
              <p>Preencha os dados abaixo e nossa equipe entrará em contato em até 15 minutos.</p>
            </div>
            
            <form className="modal-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nome Completo</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              
              <div className="form-group">
                <label>WhatsApp / Telefone</label>
                <input 
                  type="tel" 
                  required 
                  placeholder="(00) 00000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              
              <div className="form-group">
                <label>Especialidade Desejada (Opcional)</label>
                <select 
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="">Selecione...</option>
                  {services.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>Preferência de Profissional (Opcional)</label>
                <select 
                  value={formData.dentist}
                  onChange={(e) => setFormData({...formData, dentist: e.target.value})}
                >
                  <option value="">Qualquer profissional disponível</option>
                  {dentists.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                </select>
              </div>
              
              <button type="submit" className="btn btn-primary w-100 mt-3">
                Solicitar Agendamento
              </button>
            </form>
          </>
        ) : (
          <div className="modal-success">
            <CheckCircle size={64} color="var(--secondary)" />
            <h3>Solicitação Enviada!</h3>
            <p>Obrigado, {formData.name.split(' ')[0]}. Nossa equipe de atendimento via entrar em contato no número {formData.phone} em instantes para confirmar seu horário.</p>
            <button className="btn btn-outline mt-4" onClick={handleReset}>
              Voltar ao site
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentModal;
