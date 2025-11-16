import type { Metadata } from 'next'
import Link from 'next/link'
import { Zap, TrendingUp, Shield, BarChart3, Database, Mail, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Home - Premium WordPress Plugins',
  description: 'Stop wasting time on plugins that break your site or don\'t deliver. We handpick, test, and guarantee every plugin in our store.',
  openGraph: {
    title: 'PluginForgeHQ - Website Plugins That Actually Work',
    description: 'Stop wasting time on plugins that break your site or don\'t deliver.',
    url: 'https://pluginforgehq.store',
  }
}

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-new">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center">
              <h1 className="hero-title-new">
                Website Plugins That Actually<br />
                <span className="text-primary-blue">Work</span>
              </h1>
              <p className="hero-subtitle-new">
                Stop wasting time on plugins that break your site or don't deliver. We handpick, test, and guarantee<br />
                every plugin in our store. Build better websites, faster.
              </p>
              <div className="hero-cta-new">
                <Link href="/plugins" className="btn btn-primary-blue">
                  Browse Plugins
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link href="/contact" className="btn btn-outline-dark">
                  Suggest a Plugin
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem-Solution Section */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>What Do You Want to Solve Today?</h2>
            <p>Find the perfect plugin for your needs. Every solution is battle-tested and ready to go.</p>
          </div>
          
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <div className="solution-icon solution-icon-performance">
                  <Zap size={32} />
                </div>
                <h3 className="solution-title">Performance</h3>
                <p className="solution-description">Speed up your website</p>
                <Link href="/plugins?category=performance" className="solution-link">
                  Explore solutions
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <div className="solution-icon solution-icon-seo">
                  <TrendingUp size={32} />
                </div>
                <h3 className="solution-title">SEO & Marketing</h3>
                <p className="solution-description">Get more traffic</p>
                <Link href="/plugins?category=seo" className="solution-link">
                  Explore solutions
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="solution-card solution-card-active">
                <div className="solution-icon solution-icon-security">
                  <Shield size={32} />
                </div>
                <h3 className="solution-title">Security</h3>
                <p className="solution-description">Protect your site</p>
                <Link href="/plugins?category=security" className="solution-link">
                  Explore solutions
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <div className="solution-icon solution-icon-analytics">
                  <BarChart3 size={32} />
                </div>
                <h3 className="solution-title">Analytics</h3>
                <p className="solution-description">Understand your visitors</p>
                <Link href="/plugins?category=analytics" className="solution-link">
                  Explore solutions
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="solution-card">
                <div className="solution-icon solution-icon-backup">
                  <Database size={32} />
                </div>
                <h3 className="solution-title">Backup & Recovery</h3>
                <p className="solution-description">Never lose data</p>
                <Link href="/plugins?category=backup" className="solution-link">
                  Explore solutions
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Plugins */}
      <section className="section section-light">
        <div className="container">
          <div className="section-title">
            <h2>Featured Plugins</h2>
            <p>Our launch collection. Five plugins we're proud to put our name on.</p>
          </div>

          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="plugin-card-new">
                <div className="plugin-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop" 
                    alt="SpeedBoost Pro"
                    className="plugin-image-new"
                  />
                </div>
                <div className="plugin-content-new">
                  <span className="plugin-category-badge">Performance</span>
                  <h3 className="plugin-title-new">SpeedBoost Pro</h3>
                  <p className="plugin-description-new">Make your website lightning fast</p>
                  <div className="plugin-footer-new">
                    <div className="plugin-price-new">$49</div>
                    <Link href="/plugins/speedboost-pro" className="btn btn-primary-blue btn-sm">
                      View Details
                      <ArrowRight className="ml-1" size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="plugin-card-new">
                <div className="plugin-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop" 
                    alt="SEO Master Suite"
                    className="plugin-image-new"
                  />
                </div>
                <div className="plugin-content-new">
                  <span className="plugin-category-badge plugin-category-seo">SEO & Marketing</span>
                  <h3 className="plugin-title-new">SEO Master Suite</h3>
                  <p className="plugin-description-new">Get found on Google without the guesswork</p>
                  <div className="plugin-footer-new">
                    <div className="plugin-price-new">$39</div>
                    <Link href="/plugins/seo-master-suite" className="btn btn-primary-blue btn-sm">
                      View Details
                      <ArrowRight className="ml-1" size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="plugin-card-new">
                <div className="plugin-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop" 
                    alt="Security Shield Plus"
                    className="plugin-image-new"
                  />
                </div>
                <div className="plugin-content-new">
                  <span className="plugin-category-badge plugin-category-security">Security</span>
                  <h3 className="plugin-title-new">Security Shield Plus</h3>
                  <p className="plugin-description-new">Sleep soundly knowing your site is protected</p>
                  <div className="plugin-footer-new">
                    <div className="plugin-price-new">$59</div>
                    <Link href="/plugins/security-shield-plus" className="btn btn-primary-blue btn-sm">
                      View Details
                      <ArrowRight className="ml-1" size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="plugin-card-new">
                <div className="plugin-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop" 
                    alt="Analytics Pro"
                    className="plugin-image-new"
                  />
                </div>
                <div className="plugin-content-new">
                  <span className="plugin-category-badge plugin-category-analytics">Analytics</span>
                  <h3 className="plugin-title-new">Analytics Pro</h3>
                  <p className="plugin-description-new">Understand your visitors, grow your business</p>
                  <div className="plugin-footer-new">
                    <div className="plugin-price-new">$29</div>
                    <Link href="/plugins/analytics-pro" className="btn btn-primary-blue btn-sm">
                      View Details
                      <ArrowRight className="ml-1" size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6">
              <div className="plugin-card-new">
                <div className="plugin-image-wrapper">
                  <img 
                    src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop" 
                    alt="Backup Guardian"
                    className="plugin-image-new"
                  />
                </div>
                <div className="plugin-content-new">
                  <span className="plugin-category-badge plugin-category-backup">Backup & Recovery</span>
                  <h3 className="plugin-title-new">Backup Guardian</h3>
                  <p className="plugin-description-new">Never lose your hard work again</p>
                  <div className="plugin-footer-new">
                    <div className="plugin-price-new">$35</div>
                    <Link href="/plugins/backup-guardian" className="btn btn-primary-blue btn-sm">
                      View Details
                      <ArrowRight className="ml-1" size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-5">
            <Link href="/plugins" className="btn btn-dark btn-lg">
              View All Plugins
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <div className="newsletter-icon">
                <Mail size={64} />
              </div>
              <h2 className="newsletter-title">Stay in the Loop</h2>
              <p className="newsletter-description">
                Get notified when we add new plugins, publish helpful resources, and share exclusive tips for<br />
                building better websites.
              </p>
              <form className="newsletter-form">
                <input 
                  type="email" 
                  className="newsletter-input" 
                  placeholder="your@email.com"
                  required
                />
                <button type="submit" className="btn btn-dark">
                  Subscribe
                </button>
              </form>
              <p className="newsletter-disclaimer">No spam, ever. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Section */}
      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4 text-center">
              <div className="value-icon value-icon-green">
                <Shield size={32} />
              </div>
              <h3 className="value-title">Curated Quality</h3>
              <p className="value-description">
                Every plugin is personally tested and vetted. If it's in our store, it works.
              </p>
            </div>

            <div className="col-lg-4 text-center">
              <div className="value-icon value-icon-blue">
                <Mail size={32} />
              </div>
              <h3 className="value-title">Hands-On Support</h3>
              <p className="value-description">
                Real people who care about your success. Get help when you need it.
              </p>
            </div>

            <div className="col-lg-4 text-center">
              <div className="value-icon value-icon-purple">
                <TrendingUp size={32} />
              </div>
              <h3 className="value-title">Regular Updates</h3>
              <p className="value-description">
                Plugins stay current with the latest standards and security practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feedback CTA Section */}
      <section className="feedback-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="feedback-title">We Want to Hear From You</h2>
              <p className="feedback-description">
                What plugin would make your life easier? What problems are you trying to solve? Your<br />
                feedback shapes what we build next.
              </p>
              <Link href="/contact" className="btn btn-primary-blue btn-lg">
                Share Your Ideas
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}