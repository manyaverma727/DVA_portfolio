import React from 'react';
import './Hero.css';

export function Hero() {
  return (
    <section id="hero" className="hero">
      <p className="hero-greeting">Hi, my name is</p>
      <h1 className="hero-title">Manya.</h1>
      <h2 className="hero-subtitle">I turn data into <span className="accent">decisions.</span></h2>
      <p className="hero-text">
        I'm a developer and data analyst building end-to-end pipelines, interactive dashboards, and functional web experiences.
      </p>
      <div className="hero-cta">
        <a href="#projects" className="btn btn-primary">View My Work</a>
        <a href="#contact" className="btn btn-secondary">Get in Touch</a>
      </div>
    </section>
  );
}
