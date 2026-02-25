import React from 'react'
import './Home.css'
import Logo from '../components/Logo'

function Home({ onStart }) {

  return (
    <div className="home-container app">
      <header className="home-hero">
        <div className="home-hero-inner">
          <div className="brand-row">
            <Logo size="large" />
            <div className="brand-text">
              <h1 className="home-title">KLU Learning Platform</h1>
              <p className="home-tag">Upskill fast — courses, admin tools, and student management in one lightweight app.</p>
            </div>
          </div>

          <p className="home-sub">Register as an Admin or Student, manage registrations, run exports, and protect signups with modern verification tools.</p>

          <div className="home-actions">
            <button className="btn-primary" onClick={onStart}>Get Started</button>
            <button className="btn-secondary" onClick={() => window.scrollTo({top: 600, behavior: 'smooth'})}>See Features</button>
          </div>
        </div>
      </header>

      <main>
        <section className="home-stats">
          <div className="stat">
            <div className="stat-number">12k+</div>
            <div className="stat-label">Active Learners</div>
          </div>
          <div className="stat">
            <div className="stat-number">450+</div>
            <div className="stat-label">Courses & Modules</div>
          </div>
          <div className="stat">
            <div className="stat-number">99.8%</div>
            <div className="stat-label">Uptime</div>
          </div>
        </section>

        <section className="home-features" id="features">
          <article>
            <h3>Secure Signup</h3>
            <p>Built-in CAPTCHA and OTP-friendly flows protect registrations while keeping UX simple.</p>
          </article>

          <article>
            <h3>Admin Tools</h3>
            <p>Manage students, export data, and review registrations with an intuitive dashboard.</p>
          </article>

          <article>
            <h3>Saved Items & Wishlist</h3>
            <p>Personalize learning paths with saved items and priorities — ready for API integration.</p>
          </article>

          <article>
            <h3>Accessibility & Performance</h3>
            <p>Lightweight, responsive UI with accessibility-first components and fast load times.</p>
          </article>
        </section>

        <section className="home-testimonial">
          <blockquote>
            "KLU helped our students learn faster — reliable, easy to manage, and delightful to use."
            <footer>— Jane Smith, Head of Curriculum</footer>
          </blockquote>
        </section>

        <footer className="home-footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <Logo size="small" />
              <div>© {new Date().getFullYear()} KLU. All rights reserved.</div>
            </div>
            <div className="footer-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

export default Home
