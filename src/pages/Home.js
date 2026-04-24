import React from 'react';
import './Home.css';
import profilePic from '../assets/profile.png';

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Hi, I'm <span className="highlight">Ashish Varma</span> 👋</h1>
          <p className="tagline">CSE Student · ML Enthusiast · Problem Solver</p>
        </div>
        <div className="hero-image">
          <div className="profile-placeholder">
            <img src={profilePic} alt="Ashish Varma" />
          </div>
        </div>
      </section>

      {/* About Me */}
      <section className="section about">
        <h2>About Me</h2>
        <p>
          I'm Dandu Ashish Varma, a 3rd-year Computer Science and Engineering student at Mahindra
          University with a deep passion for Machine Learning and building intelligent systems that
          solve real-world problems. I enjoy turning messy data and complex ideas into working
          solutions — whether that's predicting employee attrition, simulating how information
          spreads through networks, or helping elderly users stay healthy with AI-powered monitoring.
          Outside of code, I'm always exploring the intersection of AI and human impact.
        </p>
      </section>

      {/* Research Interests */}
      <section className="section research">
        <h2>Research Interests</h2>
        <div className="tags">
          {[
            'Machine Learning',
            'Natural Language Processing',
            'AI for Healthcare',
            'Network Analysis',
            'Big Data Analytics',
            'Speech & Audio Processing',
          ].map(interest => (
            <span className="tag" key={interest}>{interest}</span>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="section skills">
        <h2>Skills</h2>
        <div className="skill-group">
          <h4>Languages</h4>
          <div className="tags">
            {['C', 'Python', 'JavaScript', 'HTML', 'CSS', 'SQL'].map(skill => (
              <span className="tag skill-tag" key={skill}>{skill}</span>
            ))}
          </div>
        </div>
        <div className="skill-group" style={{ marginTop: '14px' }}>
          <h4>Tools & Platforms</h4>
          <div className="tags">
            {['Git', 'GitHub', 'VS Code', 'React', 'Scikit-learn', 'Pandas', 'Matplotlib', 'XGBoost', 'FFmpeg'].map(skill => (
              <span className="tag tool-tag" key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Details */}
      <section className="section details">
        <h2>Personal Details</h2>
        <div className="details-card">
          <div className="detail-row">
            <span className="detail-icon">👤</span>
            <div>
              <strong>Name</strong>
              <p>Dandu Ashish Varma</p>
            </div>
          </div>
          <div className="detail-row">
            <span className="detail-icon">📞</span>
            <div>
              <strong>Phone</strong>
              <p>+91 8008012348</p>
            </div>
          </div>
          <div className="detail-row">
            <span className="detail-icon">📧</span>
            <div>
              <strong>Personal Email</strong>
              <p>ashdandu23@gmail.com</p>
            </div>
          </div>
          <div className="detail-row">
            <span className="detail-icon">🎓</span>
            <div>
              <strong>College Email</strong>
              <p>se23ucse052@mahindrauniversity.edu.in</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
