import React from 'react';
import './Projects.css';

export function Projects() {
  return (
    <section id="projects" className="section">
      <h3 className="section-title">Projects</h3>
      <div className="projects-grid">
        <div className="card project-card">
          <h4>Travel & Infrastructure Analytics</h4>
          <p>Developed a comprehensive analysis of transportation networks and their
            correlation with regional infrastructure quality.
            Processed diverse datasets to identify bottlenecks in urban mobility, providing
            data-backed recommendations for improving public transit efficiency and
            infrastructure investment.</p>
          <div className="tech-stack">
            <span>Python</span>
            <span>Pandas</span>
            <span>Excel</span>
          </div>
          <a href="#" className="project-link">Read More →</a>
        </div>
        <div className="card project-card">
          <h4>RHoMIS-Analytics</h4>
          <p>Engineered a data analytics pipeline to process RHoMIS (Rural Household Multi-
            Indicator Survey) datasets, focusing on standardizing 750+ variables into
            actionable socio-economic indicators.
            Implemented automated data cleaning and visualization scripts to analyze food
            security, climate-smart agriculture practices, and gender equity across diverse
            global datasets.</p>
          <div className="tech-stack">
            <span>Tableau</span>
            <span>Data Viz</span>
          </div>
          <a href="#" className="https://github.com/manyaverma727/Section-C_G-7_RHoMIS-Analytics">Read More →</a>
        </div>
      </div>
    </section>
  );
}
