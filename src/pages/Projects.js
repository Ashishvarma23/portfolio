import React from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Elder-Friendly Single-Language Video Experience',
    date: 'March 2026 – Present',
    description:
      'Built a system to convert multilingual videos into clear Hindi/English dubbed videos for elderly viewers. Used Whisper for speech recognition, NLLB-200 for translation, and MMS-TTS for speech synthesis. Implemented time-locked dubbing to keep translated speech synchronized with the original video.',
    tech: ['Python', 'Whisper', 'NLLB-200', 'MMS-TTS', 'FFmpeg'],
    github: 'https://github.com/Ashishvarma23',
  },
  {
    id: 2,
    title: 'AI Health Risk Monitoring System',
    date: 'April 2026 – Present',
    description:
      'Built a hybrid AI health monitoring system for elderly users to predict daily health risk using vital signs, medication adherence, symptoms, and short-term trends. Integrated an LLM layer to generate personalized explanations, alerts, and lifestyle recommendations.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'Matplotlib', 'OpenAI API'],
    github: 'https://github.com/Ashishvarma23',
  },
  {
    id: 3,
    title: 'Employee Attrition & Salary Estimation',
    date: 'April 2025',
    description:
      'Built ML models using Logistic Regression, Random Forest, and XGBoost to predict employee attrition and estimate salary trends. Performed data preprocessing, EDA, and feature engineering on HR datasets. Evaluated using Accuracy, F1-score, RMSE, and R² metrics.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib', 'XGBoost'],
    github: 'https://github.com/Ashishvarma23',
  },
  {
    id: 4,
    title: 'Positive vs Negative Message Spread',
    date: 'December 2025',
    description:
      'Simulated information diffusion in networks using the Independent Cascade (IC) model. Analyzed spread patterns of positive vs negative messages across various network structures and visualized diffusion behavior and influence propagation.',
    tech: ['Python', 'NetworkX'],
    github: 'https://github.com/Ashishvarma23',
  },
  {
    id: 5,
    title: 'Comparative Big Data Analysis of BSE, NYSE & SSE',
    date: 'April 2026 – Present',
    description:
      'Collected and cleaned long-term daily stock market data across major global exchanges. Performed time-series analysis including trend analysis, returns, rolling volatility, and drawdown. Studied market behavior during the Dot-Com Bubble, 2008 Financial Crisis, and COVID-19 pandemic.',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Big Data'],
    github: 'https://github.com/Ashishvarma23',
  },
];

function Projects() {
  return (
    <div className="projects-page">
      <h1>My Projects</h1>
      <p className="subtitle">Things I've built — from ML pipelines to network simulations 🛠️</p>

      <div className="projects-grid">
        {projects.map(project => (
          <div className="project-card" key={project.id}>
            <div className="card-header">
              <span className="folder-icon">📁</span>
              <div className="card-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  🔗 GitHub
                </a>
              </div>
            </div>
            <div className="card-date">{project.date}</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-stack">
              {project.tech.map(t => (
                <span className="tech-badge" key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
