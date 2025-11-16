import type { Metadata } from 'next'
import Link from 'next/link'
import { Target, Heart, Users, Sparkles, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us - Our Story & Mission',
  description: 'Learn about PluginForgeHQ, our mission to create the best WordPress plugins, and the team behind our success.',
  openGraph: {
    title: 'About Us | PluginForgeHQ',
    description: 'Learn about PluginForgeHQ and our mission to create the best WordPress plugins.',
    url: 'https://pluginforgehq.store/about',
  }
}

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-new">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto text-center">
              <h1 className="hero-title-new">Built by Someone Who Gets It</h1>
              <p className="hero-subtitle-new">
                PluginForgeHQ started with a simple frustration: too many website plugins promise the world<br />
                but deliver headaches. Broken sites, bloated code, zero support. We decided to do something<br />
                about it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <h2 className="about-section-title">Our Story</h2>
              <div className="about-story-content">
                <p className="mb-4">
                  Like many people building websites, I spent years trying different plugins. Some were brilliant. Most were not. The problem wasn't just bad code—it was the entire experience. Confusing documentation, abandoned support forums, and features that sounded great but never worked quite right.
                </p>
                <p className="mb-4">
                  After wasting too many weekends troubleshooting conflicts and fixing broken sites, I realized there had to be a better way. What if someone actually tested these things before selling them? What if quality came first, and quantity second?
                </p>
                <p className="mb-4">
                  That's how PluginForgeHQ was born. Every plugin we offer has been personally tested on real sites. We don't list something unless we'd use it ourselves. No fluff, no broken promises—just tools that work.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Values, Community */}
      <section className="section section-light">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-4">
              <div className="about-value-card">
                <div className="about-value-icon about-value-icon-blue">
                  <Target size={32} />
                </div>
                <h3 className="about-value-title">Our Mission</h3>
                <p className="about-value-description">
                  Make website building less painful by offering only plugins that actually solve real problems.
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="about-value-card">
                <div className="about-value-icon about-value-icon-green">
                  <Heart size={32} />
                </div>
                <h3 className="about-value-title">Our Values</h3>
                <p className="about-value-description">
                  Quality over quantity. Honest reviews. Real support. Your success matters more than our sales numbers.
                </p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="about-value-card">
                <div className="about-value-icon about-value-icon-purple">
                  <Users size={32} />
                </div>
                <h3 className="about-value-title">Our Community</h3>
                <p className="about-value-description">
                  Built by website builders, for website builders. We're in this together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="about-section-title mb-3">Meet the Team</h2>
              <p className="about-team-subtitle">
                Right now, it's just me—but that means you get personal attention and someone who genuinely cares<br />
                about solving your problems.
              </p>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-lg-6 mx-auto">
              <div className="team-card">
                <div className="team-avatar">
                  <span className="team-avatar-letter">P</span>
                </div>
                <h3 className="team-name">Founder & Curator</h3>
                <p className="team-description">
                  Web developer, plugin tester, and your first line of support. I personally review every plugin and answer every message.
                </p>
                <Link href="/contact" className="team-contact-link">
                  Get in touch
                  <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Journey to Five */}
      <section className="section section-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <h2 className="about-section-title">The Journey to Five</h2>
              <p className="mb-4">
                Our launch collection of five plugins wasn't random. These are the tools I found myself recommending over and over to clients and fellow developers. They each solve a specific, common problem:
              </p>

              <ul className="about-plugin-list">
                <li><strong>SpeedBoost Pro</strong> – Because slow sites lose visitors</li>
                <li><strong>SEO Master Suite</strong> – Because getting found matters</li>
                <li><strong>Security Shield Plus</strong> – Because peace of mind is priceless</li>
                <li><strong>Analytics Pro</strong> – Because guessing isn't a strategy</li>
                <li><strong>Backup Guardian</strong> – Because disasters happen</li>
              </ul>

              <p className="mb-4">
                Each one has been battle-tested on dozens of sites. They work together without conflicts. They don't slow your site down. And they actually do what they promise.
              </p>

              <div className="about-quote">
                <p className="about-quote-text">
                  "I spent three months testing and refining this launch collection. These aren't just plugins I'm selling—they're tools I rely on for my own projects."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Next */}
      <section className="whats-next-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto text-center">
              <div className="whats-next-icon">
                <Sparkles size={64} />
              </div>
              <h2 className="whats-next-title">What's Next?</h2>
              <p className="whats-next-description">
                This is just the beginning. We're actively working on new plugins and improving the existing<br />
                ones based on real user feedback.
              </p>
            </div>
          </div>

          <div className="row g-4 mt-5">
            <div className="col-lg-6">
              <div className="whats-next-card">
                <h3 className="whats-next-card-title">Coming Soon</h3>
                <ul className="whats-next-list">
                  <li>• Form builder with smart validation</li>
                  <li>• E-commerce conversion optimizer</li>
                  <li>• Advanced content scheduler</li>
                  <li>• Multi-site management tools</li>
                </ul>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="whats-next-card whats-next-card-highlight">
                <h3 className="whats-next-card-title">We're Listening</h3>
                <p className="whats-next-card-description">
                  What should we build next? Your suggestions directly influence our roadmap.
                </p>
                <Link href="/contact" className="whats-next-link">
                  Share your ideas
                  <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-5">
            <p className="whats-next-footer-text">Want to be part of this journey? Join our community.</p>
            <div className="d-flex gap-3 justify-content-center mt-4 flex-wrap">
              <Link href="/plugins" className="btn btn-primary-blue btn-lg">
                Explore Plugins
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link href="/contact" className="btn btn-outline-light btn-lg">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}