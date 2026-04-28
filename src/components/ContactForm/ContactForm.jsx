// Formulaire de contact contrôlé avec validation temps réel
import { useState } from 'react';
import { useFormValidation } from '../../hooks/useFormValidation';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { serviceOptions, typeOptions } from '../../data/mockData';
import { Send, CheckCircle, AlertCircle, MessageSquare } from 'lucide-react';
import './ContactForm.css';

export default function ContactForm() {
  const { formData, errors, touched, handleChange, handleBlur, validateAll, resetForm, isFormValid } = useFormValidation();
  const [requestCount, setRequestCount] = useLocalStorage('dataoffice-request-count', 0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateAll()) {
      setRequestCount(prev => prev + 1);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        resetForm();
      }, 3000);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Nous contacter</h2>
        <p className="section-subtitle">Une question, un projet ? L'équipe Data Office est à votre écoute</p>

        <div className="contact-layout">
          {/* Compteur de demandes */}
          <div className="contact-info">
            <div className="contact-counter">
              <MessageSquare size={24} />
              <div>
                <div className="contact-counter__value">{requestCount}</div>
                <div className="contact-counter__label">demande{requestCount !== 1 ? 's' : ''} envoyée{requestCount !== 1 ? 's' : ''}</div>
              </div>
            </div>
            <div className="contact-info__text">
              <h3>Temps de réponse moyen</h3>
              <p>Nous répondons sous 24h ouvrées. Pour les urgences, contactez directement votre Data Engineer référent.</p>
            </div>
          </div>

          {/* Formulaire */}
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {isSubmitted ? (
              <div className="contact-form__success">
                <CheckCircle size={48} />
                <h3>Demande envoyée !</h3>
                <p>Nous reviendrons vers vous dans les plus brefs délais.</p>
              </div>
            ) : (
              <>
                {/* Nom */}
                <div className={`form-group ${touched.nom && errors.nom ? 'form-group--error' : ''}`}>
                  <label htmlFor="nom">Nom complet *</label>
                  <input
                    id="nom"
                    type="text"
                    placeholder="Jean Dupont"
                    value={formData.nom}
                    onChange={e => handleChange('nom', e.target.value)}
                    onBlur={() => handleBlur('nom')}
                  />
                  {touched.nom && errors.nom && (
                    <span className="form-error"><AlertCircle size={14} /> {errors.nom}</span>
                  )}
                </div>

                {/* Email */}
                <div className={`form-group ${touched.email && errors.email ? 'form-group--error' : ''}`}>
                  <label htmlFor="email">Email professionnel *</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jean.dupont@entreprise.com"
                    value={formData.email}
                    onChange={e => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                  />
                  {touched.email && errors.email && (
                    <span className="form-error"><AlertCircle size={14} /> {errors.email}</span>
                  )}
                </div>

                {/* Service et Type sur la même ligne */}
                <div className="form-row">
                  <div className={`form-group ${touched.service && errors.service ? 'form-group--error' : ''}`}>
                    <label htmlFor="service">Service concerné *</label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={e => handleChange('service', e.target.value)}
                      onBlur={() => handleBlur('service')}
                    >
                      <option value="">Sélectionner...</option>
                      {serviceOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {touched.service && errors.service && (
                      <span className="form-error"><AlertCircle size={14} /> {errors.service}</span>
                    )}
                  </div>

                  <div className={`form-group ${touched.type && errors.type ? 'form-group--error' : ''}`}>
                    <label htmlFor="type">Type de demande *</label>
                    <select
                      id="type"
                      value={formData.type}
                      onChange={e => handleChange('type', e.target.value)}
                      onBlur={() => handleBlur('type')}
                    >
                      <option value="">Sélectionner...</option>
                      {typeOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    {touched.type && errors.type && (
                      <span className="form-error"><AlertCircle size={14} /> {errors.type}</span>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className={`form-group ${touched.message && errors.message ? 'form-group--error' : ''}`}>
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Décrivez votre besoin..."
                    value={formData.message}
                    onChange={e => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                  />
                  {touched.message && errors.message && (
                    <span className="form-error"><AlertCircle size={14} /> {errors.message}</span>
                  )}
                </div>

                {/* Bouton submit */}
                <button
                  type="submit"
                  className={`form-submit ${isFormValid ? 'form-submit--valid' : ''}`}
                >
                  <Send size={18} />
                  Envoyer la demande
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
