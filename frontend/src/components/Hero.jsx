import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">✨ Formation complète au code de la route</div>
        <h1 className="hero-title">
          AUTO-ÉCOLE <span>IMMERSIVE</span>
        </h1>
        <p className="hero-description">
          Votre parcours complet vers le permis de conduire. Formation interactive, quiz détaillés,
          panneaux de signalisation et vérifications techniques — tout le contenu visible et
          accessible.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary">Commencer la formation</button>
          <button className="btn btn-secondary">Essayer un quiz</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
