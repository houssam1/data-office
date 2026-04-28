// Section héro avec titre, description et animation
import { heroData } from '../../data/mockData';
import { ArrowDown, Sparkles } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__container container">
        <div className="hero__badge fade-in-up">
          <Sparkles size={16} />
          <span>Équipe de 15 experts data</span>
        </div>
        <h1 className="hero__title fade-in-up" style={{ animationDelay: '0.1s' }}>
          {heroData.title}
        </h1>
        <p className="hero__subtitle fade-in-up" style={{ animationDelay: '0.2s' }}>
          {heroData.subtitle}
        </p>
        <p className="hero__description fade-in-up" style={{ animationDelay: '0.3s' }}>
          {heroData.description}
        </p>
        <div className="hero__actions fade-in-up" style={{ animationDelay: '0.4s' }}>
          <button
            className="hero__cta hero__cta--primary"
            onClick={() => document.getElementById('projets')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Découvrir nos projets
          </button>
          <button
            className="hero__cta hero__cta--secondary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Nous contacter
          </button>
        </div>
        <button
          className="hero__scroll-indicator fade-in-up"
          style={{ animationDelay: '0.6s' }}
          onClick={() => document.getElementById('kpi')?.scrollIntoView({ behavior: 'smooth' })}
          aria-label="Scroll down"
        >
          <ArrowDown size={20} />
        </button>
      </div>
    </section>
  );
}
