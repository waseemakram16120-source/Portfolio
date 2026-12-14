import { profile } from "../data.js";

export default function About() {
  return (
    <section className="alt" id="about">
      <div className="container about-grid">
        <div className="about-photo">
          <img src="/images/profile-800.jpg" alt="Portrait of Muhammad Waseem Akram, Full-Stack Web Developer" width="800" height="800" loading="lazy" />
          <div className="about-count"><strong>5+</strong><span>Projects Built</span></div>
        </div>
        <div className="about-text">
          <p className="eyebrow">About Me</p>
          <h2>Professional Bio</h2>
          <p>{profile.bio1}</p>
          <p>{profile.bio2}</p>
          <div className="mini-cards">
            <div className="mini-card">
              <span className="icon">🎯</span>
              <h3>Mission</h3>
              <p>{profile.mission}</p>
            </div>
            <div className="mini-card">
              <span className="icon">👁️</span>
              <h3>Vision</h3>
              <p>{profile.vision}</p>
            </div>
          </div>
          <div className="stats-strip" aria-label="Work by the numbers">
            <div className="stat"><strong>5+</strong><span>Projects Built</span></div>
            <div className="stat"><strong>135+</strong><span>Exam Questions</span></div>
            <div className="stat"><strong>90</strong><span>Interview Questions</span></div>
            <div className="stat"><strong>6</strong><span>MathQuest Units</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
