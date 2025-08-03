import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              <span className="gradient-text">AI-Powered</span> Influencer Marketing
            </h1>
            <p className="hero-subtitle">
              Transform your brand with AI-driven influencer campaigns. Create, match, and promote content faster and more cost-effectively than traditional agencies.
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">Start Your Campaign</Link>
              <Link to="/about" className="btn btn-secondary">Learn More</Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="ai-visual">
              <div className="ai-network">
                {/* Central AI Hub */}
                <div className="ai-hub">
                  <div className="ai-core">
                    <i className="fas fa-brain"></i>
                    <div className="ai-pulse"></div>
                    <div className="ai-pulse-delay"></div>
                  </div>
                  <div className="ai-label">AI Engine</div>
                </div>

                {/* Brand Node */}
                <div className="network-node brand-node">
                  <div className="node-icon">
                    <i className="fas fa-building"></i>
                  </div>
                  <div className="node-label">Brand</div>
                  <div className="node-connection"></div>
                </div>

                {/* Influencer Nodes */}
                <div className="network-node influencer-node influencer-1">
                  <div className="node-icon">
                    <i className="fas fa-user"></i>
                  </div>
                  <div className="node-label">Creator</div>
                  <div className="node-connection"></div>
                  <div className="engagement-badge">2.5M</div>
                </div>

                <div className="network-node influencer-node influencer-2">
                  <div className="node-icon">
                    <i className="fas fa-user"></i>
                  </div>
                  <div className="node-label">Creator</div>
                  <div className="node-connection"></div>
                  <div className="engagement-badge">1.8M</div>
                </div>

                <div className="network-node influencer-node influencer-3">
                  <div className="node-icon">
                    <i className="fas fa-user"></i>
                  </div>
                  <div className="node-label">Creator</div>
                  <div className="node-connection"></div>
                  <div className="engagement-badge">3.2M</div>
                </div>

                <div className="network-node influencer-node influencer-4">
                  <div className="node-icon">
                    <i className="fas fa-user"></i>
                  </div>
                  <div className="node-label">Creator</div>
                  <div className="node-connection"></div>
                  <div className="engagement-badge">1.1M</div>
                </div>

                {/* Content Flow Elements */}
                <div className="content-flow">
                  <div className="content-item">
                    <i className="fas fa-video"></i>
                    <span>Video Scripts</span>
                  </div>
                  <div className="content-item">
                    <i className="fas fa-edit"></i>
                    <span>Captions</span>
                  </div>
                  <div className="content-item">
                    <i className="fas fa-image"></i>
                    <span>Visual Concepts</span>
                  </div>
                </div>

                {/* Data Particles */}
                <div className="data-particles">
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="particle"></div>
                  <div className="particle"></div>
                </div>

                {/* Analytics Dashboard */}
                <div className="analytics-dashboard">
                  <div className="metric">
                    <div className="metric-value">85%</div>
                    <div className="metric-label">ROI</div>
                  </div>
                  <div className="metric">
                    <div className="metric-value">10M+</div>
                    <div className="metric-label">Reach</div>
                  </div>
                  <div className="metric">
                    <div className="metric-value">500+</div>
                    <div className="metric-label">Campaigns</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="featured-services section">
        <div className="container">
          <div className="section-header">
            <h2>Our Core Services</h2>
            <p>AI-powered solutions for modern influencer marketing</p>
          </div>
          <div className="services-grid">
            <div className="service-card dark-card">
              <div className="service-icon">
                <i className="fas fa-robot"></i>
              </div>
              <h3>AI Content Creation</h3>
              <p>Generate engaging short-form videos, captions, and visual concepts using advanced AI technology.</p>
              <ul>
                <li>Reels, Shorts & TikTok Scripts</li>
                <li>Captions & CTAs</li>
                <li>Visual Design Concepts</li>
                <li>Product Photography Ideas</li>
              </ul>
            </div>

            <div className="service-card dark-card">
              <div className="service-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Influencer Matching</h3>
              <p>AI-powered engine to match brands with the perfect influencers based on niche, engagement, and values.</p>
              <ul>
                <li>Smart Influencer Discovery</li>
                <li>Engagement Analysis</li>
                <li>Fake Follower Detection</li>
                <li>Campaign Brief Generation</li>
              </ul>
            </div>

            <div className="service-card dark-card">
              <div className="service-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Campaign Management</h3>
              <p>End-to-end campaign management with real-time tracking and performance analytics.</p>
              <ul>
                <li>Influencer Communication</li>
                <li>Delivery Tracking</li>
                <li>Performance Reports</li>
                <li>ROI Analytics</li>
              </ul>
            </div>

            <div className="service-card dark-card">
              <div className="service-icon">
                <i className="fas fa-analytics"></i>
              </div>
              <h3>Performance Analytics</h3>
              <p>Real-time dashboards and AI-based predictive metrics for campaign optimization.</p>
              <ul>
                <li>Real-time Dashboards</li>
                <li>Predictive Analytics</li>
                <li>Engagement Tracking</li>
                <li>ROI Measurement</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card dark-card">
              <div className="stat-number">500+</div>
              <div className="stat-label">Campaigns Launched</div>
            </div>
            <div className="stat-card dark-card">
              <div className="stat-number">10M+</div>
              <div className="stat-label">Total Reach</div>
            </div>
            <div className="stat-card dark-card">
              <div className="stat-number">85%</div>
              <div className="stat-label">Average ROI</div>
            </div>
            <div className="stat-card dark-card">
              <div className="stat-number">200+</div>
              <div className="stat-label">Brands Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Influencer Marketing?</h2>
            <p>Join hundreds of brands already leveraging our AI-powered platform to create engaging content and drive real results.</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">Start Your Campaign</Link>
              <Link to="/services" className="btn btn-secondary">View Services</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 