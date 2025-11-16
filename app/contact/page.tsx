'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Mail, MessageCircle, HelpCircle, Lightbulb, ChevronDown } from 'lucide-react'

export default function ContactPage() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: 'General Question',
    message: ''
  })

  const [suggestionForm, setSuggestionForm] = useState({
    pluginName: '',
    problemSolved: '',
    details: ''
  })

  const [contactSubmitted, setContactSubmitted] = useState(false)
  const [suggestionSubmitted, setSuggestionSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Contact form submitted:', contactForm)
    setContactSubmitted(true)
    setTimeout(() => {
      setContactSubmitted(false)
      setContactForm({ name: '', email: '', subject: 'General Question', message: '' })
    }, 3000)
  }

  const handleSuggestionSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Suggestion form submitted:', suggestionForm)
    setSuggestionSubmitted(true)
    setTimeout(() => {
      setSuggestionSubmitted(false)
      setSuggestionForm({ pluginName: '', problemSolved: '', details: '' })
    }, 3000)
  }

  const faqs = [
    {
      question: 'How do I install a plugin after purchase?',
      answer: 'After purchasing, you\'ll receive a download link via email. Simply upload the plugin file to your WordPress site through the Plugins > Add New > Upload Plugin section.'
    },
    {
      question: 'Do plugins come with support?',
      answer: 'Yes! All our plugins include dedicated support. You can reach us via email, and we typically respond within 24 hours.'
    },
    {
      question: 'Can I use a plugin on multiple sites?',
      answer: 'It depends on the license you purchase. Single-site licenses work on one site, while multi-site licenses can be used on multiple sites. Check the specific plugin page for details.'
    },
    {
      question: 'What if a plugin doesn\'t work with my theme?',
      answer: 'We test all plugins with popular themes, but if you encounter issues, contact our support team. We\'ll help troubleshoot and find a solution.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'Yes, we offer a 30-day money-back guarantee. If you\'re not satisfied with your purchase, contact us within 30 days for a full refund.'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="contact-hero-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto text-center">
              <h1 className="contact-hero-title">Get in Touch</h1>
              <p className="contact-hero-subtitle">
                Questions, suggestions, or just want to say hi? We're here to help.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="contact-method-card">
                <div className="contact-method-icon contact-method-icon-blue">
                  <Mail size={32} />
                </div>
                <h3 className="contact-method-title">Email Us</h3>
                <a href="mailto:hello@pluginforgehq.store" className="contact-method-link">
                  hello@pluginforgehq.store
                </a>
                <p className="contact-method-text">Response within 24 hours</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="contact-method-card">
                <div className="contact-method-icon contact-method-icon-green">
                  <MessageCircle size={32} />
                </div>
                <h3 className="contact-method-title">WhatsApp</h3>
                <p className="contact-method-text-main">Quick questions?</p>
                <p className="contact-method-text">Chat with us directly</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="contact-method-card">
                <div className="contact-method-icon contact-method-icon-purple">
                  <HelpCircle size={32} />
                </div>
                <h3 className="contact-method-title">Support Docs</h3>
                <p className="contact-method-text-main">Self-help resources</p>
                <p className="contact-method-text">Coming soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Forms Section */}
      <section className="section section-light">
        <div className="container">
          <div className="row g-5">
            {/* Contact Form */}
            <div className="col-lg-6">
              <div className="contact-form-card">
                <h2 className="contact-form-title">Send Us a Message</h2>
                
                {contactSubmitted && (
                  <div className="alert alert-success mb-4">
                    <strong>Thank you!</strong> Your message has been sent successfully.
                  </div>
                )}

                <form onSubmit={handleContactSubmit}>
                  <div className="mb-4">
                    <label htmlFor="name" className="contact-form-label">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="contact-form-input"
                      id="name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="email" className="contact-form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="contact-form-input"
                      id="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="subject" className="contact-form-label">
                      What's this about?
                    </label>
                    <select
                      className="contact-form-input"
                      id="subject"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
                      required
                    >
                      <option value="General Question">General Question</option>
                      <option value="Technical Support">Technical Support</option>
                      <option value="Sales Inquiry">Sales Inquiry</option>
                      <option value="Partnership">Partnership</option>
                      <option value="Bug Report">Bug Report</option>
                      <option value="Feature Request">Feature Request</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label htmlFor="message" className="contact-form-label">
                      Your Message
                    </label>
                    <textarea
                      className="contact-form-textarea"
                      id="message"
                      rows={5}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary-blue w-100 btn-lg">
                    Send Message
                  </button>
                </form>
              </div>
            </div>

            {/* Plugin Suggestion Form */}
            <div className="col-lg-6">
              <div className="suggestion-form-card">
                <div className="suggestion-icon">
                  <Lightbulb size={40} />
                </div>
                <h2 className="suggestion-form-title">Suggest a Plugin</h2>
                <p className="suggestion-form-description">
                  Have an idea for a plugin that would make your life easier? We want to hear it! Your suggestions directly influence what we build next.
                </p>
                
                {suggestionSubmitted && (
                  <div className="alert alert-success mb-4">
                    <strong>Thank you!</strong> Your suggestion has been submitted.
                  </div>
                )}

                <form onSubmit={handleSuggestionSubmit}>
                  <div className="mb-4">
                    <input
                      type="text"
                      className="suggestion-form-input"
                      placeholder="Plugin name or idea"
                      value={suggestionForm.pluginName}
                      onChange={(e) => setSuggestionForm({...suggestionForm, pluginName: e.target.value})}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <input
                      type="text"
                      className="suggestion-form-input"
                      placeholder="What problem does it solve?"
                      value={suggestionForm.problemSolved}
                      onChange={(e) => setSuggestionForm({...suggestionForm, problemSolved: e.target.value})}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <textarea
                      className="suggestion-form-textarea"
                      rows={4}
                      placeholder="Tell us more about your idea..."
                      value={suggestionForm.details}
                      onChange={(e) => setSuggestionForm({...suggestionForm, details: e.target.value})}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-light w-100 btn-lg">
                    Submit Suggestion
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <h2 className="faq-section-title">Frequently Asked Questions</h2>
              
              <div className="faq-list">
                {faqs.map((faq, index) => (
                  <div key={index} className="faq-item">
                    <button
                      className="faq-question"
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    >
                      <HelpCircle size={20} className="faq-icon" />
                      <span>{faq.question}</span>
                      <ChevronDown 
                        size={20} 
                        className={`faq-chevron ${openFaq === index ? 'open' : ''}`}
                      />
                    </button>
                    {openFaq === index && (
                      <div className="faq-answer">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="faq-footer">
                <p className="faq-footer-text">Still have questions?</p>
                <Link href="#" className="faq-footer-link">
                  Ask us anything
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}