import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1>About MetafuelAI</h1>
            <p>Revolutionizing influencer marketing with AI-powered content creation and campaign management</p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                At MetafuelAI, we're transforming the influencer marketing landscape by combining cutting-edge AI technology with deep industry expertise. Our platform helps brands create engaging content, find the perfect influencers, and manage campaigns more efficiently than traditional agencies.
              </p>
              <p>
                We believe that every brand deserves access to high-quality influencer marketing without the traditional barriers of cost, time, and complexity. Our AI-powered solutions make influencer marketing accessible, scalable, and results-driven.
              </p>
            </div>
            <div className="mission-stats">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Campaigns Launched</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10M+</div>
                <div className="stat-label">Total Reach</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">85%</div>
                <div className="stat-label">Average ROI</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">200+</div>
                <div className="stat-label">Brands Served</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section section">
        <div className="container">
          <div className="section-header">
            <h2>Our Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            <div className="value-card dark-card">
              <div className="value-icon">
                <i className="fas fa-rocket"></i>
              </div>
              <h3>Innovation</h3>
              <p>Constantly pushing the boundaries of AI technology to create better influencer marketing solutions.</p>
            </div>
            <div className="value-card dark-card">
              <div className="value-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Results-Driven</h3>
              <p>Every campaign is measured by real metrics - reach, engagement, and ROI for our clients.</p>
            </div>
            <div className="value-card dark-card">
              <div className="value-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Authenticity</h3>
              <p>We believe in genuine connections between brands and influencers that resonate with audiences.</p>
            </div>
            <div className="value-card dark-card">
              <div className="value-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Efficiency</h3>
              <p>Streamlining processes to deliver faster, more cost-effective campaigns than traditional agencies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section section">
        <div className="container">
          <div className="section-header">
            <h2>Leadership Team</h2>
            <p>Meet the visionaries behind MetafuelAI</p>
          </div>
          <div className="team-grid">
            <div className="team-card dark-card">
              <div className="team-avatar">
                <i className="fas fa-user"></i>
              </div>
              <h3>Aniket Salunke</h3>
              <p className="team-role">CEO & Founder</p>
              <p>Former Head of Digital Marketing at Nike, with 10+ years in influencer marketing and AI technology.</p>
            </div>
            <div className="team-card dark-card">
              <div className="team-avatar">
                <i className="fas fa-user"></i>
              </div>
              <h3>Harish Reddy</h3>
              <p className="team-role">CTO & Co-Founder</p>
              <p>Ex-Google AI engineer with expertise in machine learning and natural language processing for content creation.</p>
            </div>
            <div className="team-card dark-card">
              <div className="team-avatar">
                <i className="fas fa-user"></i>
              </div>
              <h3>Aishwarya Hire</h3>
              <p className="team-role">CMO & Co-Founder</p>
              <p>Brand storyteller and growth strategist with a background in consumer marketing. Leads brand identity, influencer partnerships, and go-to-market campaigns at InfluenceAI.</p>
            </div>
            <div className="team-card dark-card">
              <div className="team-avatar">
                <i className="fas fa-user"></i>
              </div>
              <h3>Anil Daund</h3>
              <p className="team-role">CSO & Co-Founder</p>
              <p>Former influencer manager at TikTok, specializing in creator relationships and campaign strategy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="history-section section">
        <div className="container">
          <div className="section-header">
            <h2>Our Journey</h2>
            <p>Key milestones in our company's growth</p>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">2020</div>
              <div className="timeline-content">
                <h3>Company Founded</h3>
                <p>MetafuelAI was founded with a vision to democratize influencer marketing through AI technology.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2021</div>
              <div className="timeline-content">
                <h3>MVP Launch</h3>
                <p>Launched our first AI-powered content creation tool, serving 50+ beauty and fitness brands.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2022</div>
              <div className="timeline-content">
                <h3>Series A Funding</h3>
                <p>Raised $5M in Series A funding to expand our AI capabilities and team.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2023</div>
              <div className="timeline-content">
                <h3>Platform Expansion</h3>
                <p>Launched comprehensive influencer matching and campaign management platform.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">2024</div>
              <div className="timeline-content">
                <h3>Global Expansion</h3>
                <p>Expanded to serve 200+ brands across multiple industries with 500+ successful campaigns.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Office Section */}
      <section className="office-section section">
        <div className="container">
          <div className="section-header">
            <h2>Our Offices</h2>
            <p>Global presence, local expertise</p>
          </div>
          <div className="offices-grid">
            <div className="office-card dark-card">
              <div className="office-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>San Francisco</h3>
              <p>Headquarters</p>
              <p>123 AI Avenue, San Francisco, CA 94105</p>
            </div>
            <div className="office-card dark-card">
              <div className="office-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>New York</h3>
              <p>East Coast Hub</p>
              <p>456 Marketing Street, New York, NY 10001</p>
            </div>
            <div className="office-card dark-card">
              <div className="office-icon">
                <i className="fas fa-building"></i>
              </div>
              <h3>London</h3>
              <p>European Office</p>
              <p>789 Innovation Lane, London, UK SW1A 1AA</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 