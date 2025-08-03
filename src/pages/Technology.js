import React from 'react';
import './Technology.css';

const Technology = () => {
  return (
    <div className="technology-page">
      {/* Hero Section */}
      <section className="technology-hero">
        <div className="container">
          <div className="technology-hero-content">
            <h1>Our Technology</h1>
            <p>Built on cutting-edge AI and machine learning frameworks for influencer marketing</p>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="tech-stack-section section">
        <div className="container">
          <div className="section-header">
            <h2>Technology Stack</h2>
            <p>State-of-the-art tools and frameworks powering our influencer marketing platform</p>
          </div>
          <div className="tech-grid">
            <div className="tech-category">
              <h3>AI & Content Creation</h3>
              <div className="tech-items">
                <div className="tech-item dark-card">
                  <i className="fab fa-openai"></i>
                  <span>OpenAI GPT-4</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fas fa-image"></i>
                  <span>DALL-E 3</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fas fa-video"></i>
                  <span>Runway ML</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fas fa-microphone"></i>
                  <span>ElevenLabs</span>
                </div>
              </div>
            </div>

            <div className="tech-category">
              <h3>Social Media APIs</h3>
              <div className="tech-items">
                <div className="tech-item dark-card">
                  <i className="fab fa-instagram"></i>
                  <span>Instagram API</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fab fa-tiktok"></i>
                  <span>TikTok API</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fab fa-youtube"></i>
                  <span>YouTube API</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fab fa-twitter"></i>
                  <span>Twitter API</span>
                </div>
              </div>
            </div>

            <div className="tech-category">
              <h3>Data & Analytics</h3>
              <div className="tech-items">
                <div className="tech-item dark-card">
                  <i className="fas fa-database"></i>
                  <span>Apache Spark</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fas fa-chart-bar"></i>
                  <span>Apache Kafka</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fas fa-table"></i>
                  <span>Pandas</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fas fa-chart-pie"></i>
                  <span>NumPy</span>
                </div>
              </div>
            </div>

            <div className="tech-category">
              <h3>Machine Learning</h3>
              <div className="tech-items">
                <div className="tech-item dark-card">
                  <i className="fas fa-brain"></i>
                  <span>TensorFlow</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fas fa-fire"></i>
                  <span>PyTorch</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fas fa-language"></i>
                  <span>Hugging Face</span>
                </div>
                <div className="tech-item dark-card">
                  <i className="fas fa-microchip"></i>
                  <span>ONNX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="capabilities-section section">
        <div className="container">
          <div className="section-header">
            <h2>AI Capabilities</h2>
            <p>Advanced technologies driving our influencer marketing solutions</p>
          </div>
          <div className="capabilities-grid">
            <div className="capability-card dark-card">
              <div className="capability-icon">
                <i className="fas fa-edit"></i>
              </div>
              <h3>Content Generation</h3>
              <p>AI-powered creation of engaging social media content tailored to brand voice and audience preferences.</p>
              <ul>
                <li>Video Script Generation</li>
                <li>Caption & Hashtag Creation</li>
                <li>Visual Concept Design</li>
                <li>Brand Voice Personalization</li>
              </ul>
            </div>

            <div className="capability-card dark-card">
              <div className="capability-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Influencer Matching</h3>
              <p>Advanced algorithms to match brands with the perfect influencers based on multiple data points.</p>
              <ul>
                <li>Audience Overlap Analysis</li>
                <li>Engagement Rate Prediction</li>
                <li>Fake Follower Detection</li>
                <li>Brand Alignment Scoring</li>
              </ul>
            </div>

            <div className="capability-card dark-card">
              <div className="capability-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Performance Prediction</h3>
              <p>Machine learning models to forecast campaign performance and optimize for maximum ROI.</p>
              <ul>
                <li>Reach & Engagement Forecasting</li>
                <li>ROI Prediction Models</li>
                <li>Campaign Success Probability</li>
                <li>Optimal Timing Analysis</li>
              </ul>
            </div>

            <div className="capability-card dark-card">
              <div className="capability-icon">
                <i className="fas fa-eye"></i>
              </div>
              <h3>Visual Analysis</h3>
              <p>Computer vision technology to analyze content performance and optimize visual elements.</p>
              <ul>
                <li>Content Aesthetic Analysis</li>
                <li>Brand Consistency Checking</li>
                <li>Visual Trend Detection</li>
                <li>Thumbnail Optimization</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="architecture-section section">
        <div className="container">
          <div className="section-header">
            <h2>Platform Architecture</h2>
            <p>Scalable and robust infrastructure for influencer marketing</p>
          </div>
          <div className="architecture-content">
            <div className="architecture-diagram dark-card">
              <h3>System Architecture</h3>
              <div className="architecture-layers">
                <div className="layer">
                  <h4>Client Dashboard</h4>
                  <p>Brand interfaces, campaign management, and analytics</p>
                </div>
                <div className="layer">
                  <h4>AI Processing Layer</h4>
                  <p>Content generation, influencer matching, and performance prediction</p>
                </div>
                <div className="layer">
                  <h4>Data Layer</h4>
                  <p>Influencer databases, campaign data, and social media analytics</p>
                </div>
                <div className="layer">
                  <h4>Integration Layer</h4>
                  <p>Social media APIs, payment processing, and third-party tools</p>
                </div>
              </div>
            </div>
            <div className="architecture-features">
              <div className="feature-item">
                <i className="fas fa-shield-alt"></i>
                <h4>Data Security</h4>
                <p>Enterprise-grade security with encryption and GDPR compliance</p>
              </div>
              <div className="feature-item">
                <i className="fas fa-expand-arrows-alt"></i>
                <h4>Scalable</h4>
                <p>Auto-scaling infrastructure to handle thousands of campaigns</p>
              </div>
              <div className="feature-item">
                <i className="fas fa-sync"></i>
                <h4>Real-time</h4>
                <p>Live campaign monitoring and instant performance updates</p>
              </div>
              <div className="feature-item">
                <i className="fas fa-cogs"></i>
                <h4>Modular</h4>
                <p>Flexible architecture for easy customization and feature additions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section className="research-section section">
        <div className="container">
          <div className="section-header">
            <h2>Innovation & Research</h2>
            <p>Pushing the boundaries of AI in influencer marketing</p>
          </div>
          <div className="research-grid">
            <div className="research-card dark-card">
              <h3>AI Research</h3>
              <p>Our team conducts research on AI applications in social media marketing and content creation.</p>
              <div className="research-stats">
                <span>15+ Research Papers</span>
                <span>10+ Conference Presentations</span>
                <span>5+ Patents Filed</span>
              </div>
            </div>
            <div className="research-card dark-card">
              <h3>Open Source</h3>
              <p>We contribute to the AI and marketing communities through open source projects and tools.</p>
              <div className="research-stats">
                <span>25+ GitHub Repositories</span>
                <span>500+ Stars on GitHub</span>
                <span>200+ Contributors</span>
              </div>
            </div>
            <div className="research-card dark-card">
              <h3>Partnerships</h3>
              <p>Collaborating with leading universities and research institutions in AI and marketing.</p>
              <div className="research-stats">
                <span>8+ University Partnerships</span>
                <span>3+ Research Grants</span>
                <span>15+ Industry Collaborations</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technology; 