import React from 'react';
import './Services.css';

const Services = () => {
  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <div className="services-hero-content">
            <h1>Our Services</h1>
            <p>Comprehensive AI-powered influencer marketing solutions designed to transform your brand</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section section">
        <div className="container">
          <div className="services-grid">
            <div className="service-detail-card dark-card">
              <div className="service-header">
                <div className="service-icon">
                  <i className="fas fa-robot"></i>
                </div>
                <h3>AI Content Creation</h3>
                <p className="service-price">Starting at $2,500/month</p>
              </div>
              <div className="service-features">
                <h4>What's Included:</h4>
                <ul>
                  <li>Short-form video scripts (Reels, Shorts, TikToks)</li>
                  <li>Caption writing with optimized CTAs</li>
                  <li>Visual design concepts and thumbnails</li>
                  <li>Product photography ideas and AI edits</li>
                  <li>Personalized content based on brand tone</li>
                  <li>Unlimited revisions and iterations</li>
                </ul>
              </div>
              <div className="service-benefits">
                <h4>Benefits:</h4>
                <ul>
                  <li>10x faster content creation</li>
                  <li>Consistent brand voice across all content</li>
                  <li>Data-driven content optimization</li>
                  <li>Scalable for multiple campaigns</li>
                </ul>
              </div>
            </div>

            <div className="service-detail-card dark-card">
              <div className="service-header">
                <div className="service-icon">
                  <i className="fas fa-users"></i>
                </div>
                <h3>Influencer Matching & Campaign Planning</h3>
                <p className="service-price">Starting at $1,500/month</p>
              </div>
              <div className="service-features">
                <h4>What's Included:</h4>
                <ul>
                  <li>AI engine to match brands with relevant influencers</li>
                  <li>Custom influencer selection based on niche and engagement</li>
                  <li>Fake follower detection and authenticity verification</li>
                  <li>Campaign briefs auto-generated using brand goals</li>
                  <li>Audience overlap analysis</li>
                  <li>Competitor analysis and market research</li>
                </ul>
              </div>
              <div className="service-benefits">
                <h4>Benefits:</h4>
                <ul>
                  <li>95% accuracy in influencer matching</li>
                  <li>Reduced campaign planning time by 70%</li>
                  <li>Higher engagement rates through better matching</li>
                  <li>Risk mitigation through authenticity checks</li>
                </ul>
              </div>
            </div>

            <div className="service-detail-card dark-card">
              <div className="service-header">
                <div className="service-icon">
                  <i className="fas fa-chart-line"></i>
                </div>
                <h3>Campaign Management</h3>
                <p className="service-price">Starting at $3,000/month</p>
              </div>
              <div className="service-features">
                <h4>What's Included:</h4>
                <ul>
                  <li>End-to-end campaign management</li>
                  <li>Automated communication with influencers</li>
                  <li>Delivery tracking and approval workflows</li>
                  <li>Performance reports (reach, engagement, ROI)</li>
                  <li>Real-time campaign monitoring</li>
                  <li>Contract management and payment processing</li>
                </ul>
              </div>
              <div className="service-benefits">
                <h4>Benefits:</h4>
                <ul>
                  <li>Streamlined campaign execution</li>
                  <li>Reduced manual work by 80%</li>
                  <li>Faster campaign delivery</li>
                  <li>Comprehensive reporting and analytics</li>
                </ul>
              </div>
            </div>

            <div className="service-detail-card dark-card">
              <div className="service-header">
                <div className="service-icon">
                  <i className="fas fa-analytics"></i>
                </div>
                <h3>Performance Analytics</h3>
                <p className="service-price">Starting at $1,000/month</p>
              </div>
              <div className="service-features">
                <h4>What's Included:</h4>
                <ul>
                  <li>Real-time dashboards for clients</li>
                  <li>AI-based predictive metrics for upcoming campaigns</li>
                  <li>Engagement rate analysis and optimization</li>
                  <li>ROI tracking and attribution modeling</li>
                  <li>Competitive benchmarking</li>
                  <li>Custom reporting and insights</li>
                </ul>
              </div>
              <div className="service-benefits">
                <h4>Benefits:</h4>
                <ul>
                  <li>Data-driven campaign optimization</li>
                  <li>Predictive insights for better planning</li>
                  <li>Transparent performance tracking</li>
                  <li>Actionable recommendations for improvement</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section section">
        <div className="container">
          <div className="section-header">
            <h2>Our Process</h2>
            <p>How we deliver exceptional influencer marketing campaigns</p>
          </div>
          <div className="process-grid">
            <div className="process-step dark-card">
              <div className="step-number">01</div>
              <div className="step-icon">
                <i className="fas fa-search"></i>
              </div>
              <h3>Discovery & Analysis</h3>
              <p>We analyze your brand, target audience, and goals to create a comprehensive influencer marketing strategy.</p>
            </div>
            <div className="process-step dark-card">
              <div className="step-number">02</div>
              <div className="step-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Influencer Matching</h3>
              <p>Our AI engine identifies and matches you with the perfect influencers based on niche, engagement, and values.</p>
            </div>
            <div className="process-step dark-card">
              <div className="step-number">03</div>
              <div className="step-icon">
                <i className="fas fa-robot"></i>
              </div>
              <h3>Content Creation</h3>
              <p>AI generates engaging content including scripts, captions, and visual concepts tailored to your brand.</p>
            </div>
            <div className="process-step dark-card">
              <div className="step-number">04</div>
              <div className="step-icon">
                <i className="fas fa-play"></i>
              </div>
              <h3>Campaign Launch</h3>
              <p>We manage the entire campaign execution, from influencer communication to content approval and publishing.</p>
            </div>
            <div className="process-step dark-card">
              <div className="step-number">05</div>
              <div className="step-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3>Performance Tracking</h3>
              <p>Real-time monitoring and analytics provide insights into campaign performance and ROI.</p>
            </div>
            <div className="process-step dark-card">
              <div className="step-number">06</div>
              <div className="step-icon">
                <i className="fas fa-sync"></i>
              </div>
              <h3>Optimization</h3>
              <p>Continuous optimization based on performance data to improve future campaigns and maximize results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="industries-section section">
        <div className="container">
          <div className="section-header">
            <h2>Industries We Serve</h2>
            <p>AI solutions tailored for your industry</p>
          </div>
          <div className="industries-grid">
            <div className="industry-card dark-card">
              <div className="industry-icon">
                <i className="fas fa-tshirt"></i>
              </div>
              <h3>Fashion & Beauty</h3>
              <p>DTC fashion brands, beauty products, and lifestyle influencers</p>
              <ul>
                <li>Product launches and seasonal campaigns</li>
                <li>Beauty tutorials and reviews</li>
                <li>Fashion lookbooks and styling</li>
              </ul>
            </div>
            <div className="industry-card dark-card">
              <div className="industry-icon">
                <i className="fas fa-dumbbell"></i>
              </div>
              <h3>Fitness & Wellness</h3>
              <p>Fitness brands, supplements, and health products</p>
              <ul>
                <li>Workout routines and fitness challenges</li>
                <li>Supplement reviews and testimonials</li>
                <li>Wellness and lifestyle content</li>
              </ul>
            </div>
            <div className="industry-card dark-card">
              <div className="industry-icon">
                <i className="fas fa-mobile-alt"></i>
              </div>
              <h3>Tech & Gadgets</h3>
              <p>Technology startups, gadgets, and software products</p>
              <ul>
                <li>Product demos and reviews</li>
                <li>Tech tutorials and tips</li>
                <li>App launches and updates</li>
              </ul>
            </div>
            <div className="industry-card dark-card">
              <div className="industry-icon">
                <i className="fas fa-utensils"></i>
              </div>
              <h3>Food & Beverage</h3>
              <p>Restaurants, food brands, and beverage companies</p>
              <ul>
                <li>Recipe sharing and cooking demos</li>
                <li>Restaurant reviews and food tours</li>
                <li>Product taste tests and reviews</li>
              </ul>
            </div>
            <div className="industry-card dark-card">
              <div className="industry-icon">
                <i className="fas fa-home"></i>
              </div>
              <h3>Home & Lifestyle</h3>
              <p>Home decor, lifestyle brands, and personal development</p>
              <ul>
                <li>Home renovation and decor</li>
                <li>Lifestyle and personal development</li>
                <li>Product reviews and recommendations</li>
              </ul>
            </div>
            <div className="industry-card dark-card">
              <div className="industry-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Education & EdTech</h3>
              <p>Online courses, educational apps, and learning platforms</p>
              <ul>
                <li>Course reviews and testimonials</li>
                <li>Study tips and learning strategies</li>
                <li>Educational content and tutorials</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Let's discuss how our AI-powered influencer marketing solutions can transform your brand</p>
            <div className="cta-buttons">
              <a href="/contact" className="btn btn-primary">Get a Free Consultation</a>
              <a href="/contact" className="btn btn-secondary">Request a Demo</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services; 