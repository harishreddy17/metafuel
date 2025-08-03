import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: ''
      });
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 2000);
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero-content">
            <h1>Get In Touch</h1>
            <p>Ready to transform your influencer marketing with AI? Let's talk.</p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content-section section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2>Let's Start a Conversation</h2>
              <p>Our team of AI and influencer marketing experts is ready to help you explore the possibilities of AI-powered campaigns for your brand.</p>
              
              <div className="contact-methods">
                <div className="contact-method dark-card">
                  <div className="method-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div className="method-content">
                    <h3>Email Us</h3>
                    <p>info@metafuel.in</p>
                    <p>We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="contact-method dark-card">
                  <div className="method-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div className="method-content">
                    <h3>Call Us</h3>
                    <p>+1 (555) 123-4567</p>
                    <p>Mon-Fri, 9AM-6PM PST</p>
                  </div>
                </div>

                <div className="contact-method dark-card">
                  <div className="method-icon">
                    <i className="fas fa-calendar"></i>
                  </div>
                  <div className="method-content">
                    <h3>Schedule a Demo</h3>
                    <p>Book a 30-minute demo</p>
                    <p>See our platform in action</p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h3>Follow Us</h3>
                <div className="social-icons">
                  <a href="https://www.linkedin.com/company/metafuelai" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <i className="fab fa-linkedin"></i>
                  </a>
                  <a href="#" aria-label="Twitter">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="#" aria-label="Instagram">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#" aria-label="YouTube">
                    <i className="fab fa-youtube"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-container dark-card">
              <h2>Send us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="dark-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="dark-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="dark-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="dark-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="service">Service Interest</label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="dark-input"
                  >
                    <option value="">Select a service</option>
                    <option value="content-creation">AI Content Creation</option>
                    <option value="influencer-matching">Influencer Matching</option>
                    <option value="campaign-management">Campaign Management</option>
                    <option value="analytics">Performance Analytics</option>
                    <option value="full-service">Full Service Package</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="dark-input"
                    placeholder="Tell us about your influencer marketing needs..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary ${isSubmitting ? 'loading' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>

                {submitStatus === 'success' && (
                  <div className="success-message">
                    <i className="fas fa-check-circle"></i>
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section section">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Common questions about our AI-powered influencer marketing platform</p>
          </div>
          <div className="faq-grid">
            <div className="faq-item dark-card">
              <h3>How does your AI content creation work?</h3>
              <p>Our AI analyzes your brand voice, target audience, and campaign goals to generate engaging content including video scripts, captions, and visual concepts. The AI learns from your feedback to improve over time.</p>
            </div>

            <div className="faq-item dark-card">
              <h3>What makes your influencer matching different?</h3>
              <p>Our AI engine analyzes multiple data points including audience overlap, engagement rates, brand alignment, and fake follower detection to find the perfect influencers for your campaigns.</p>
            </div>

            <div className="faq-item dark-card">
              <h3>How much does it cost to get started?</h3>
              <p>Our services start at $1,000/month for basic analytics, up to $8,000/month for full-service packages. We offer custom pricing for enterprise clients and can work within your budget.</p>
            </div>

            <div className="faq-item dark-card">
              <h3>Can you work with small brands and startups?</h3>
              <p>Absolutely! We specialize in helping DTC brands, startups, and SMBs who can't afford traditional agencies. Our AI-powered platform makes influencer marketing accessible and cost-effective.</p>
            </div>

            <div className="faq-item dark-card">
              <h3>How do you measure campaign success?</h3>
              <p>We track real metrics including reach, engagement rates, click-through rates, conversions, and ROI. Our predictive analytics help forecast performance before campaigns launch.</p>
            </div>

            <div className="faq-item dark-card">
              <h3>Do you work with all social media platforms?</h3>
              <p>Yes! We support Instagram, TikTok, YouTube, Twitter, and LinkedIn. Our platform integrates with all major social media APIs for seamless campaign management.</p>
            </div>

            <div className="faq-item dark-card">
              <h3>How long does it take to see results?</h3>
              <p>Most clients see initial results within 2-4 weeks of campaign launch. Our AI optimization helps improve performance over time, with peak results typically achieved in 2-3 months.</p>
            </div>

            <div className="faq-item dark-card">
              <h3>Can you handle international campaigns?</h3>
              <p>Yes! We have a global network of influencers and can manage campaigns in multiple countries. Our platform supports multiple languages and cultural adaptation.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact; 