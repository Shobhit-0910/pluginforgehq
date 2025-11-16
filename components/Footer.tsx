import Link from 'next/link'
import { Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer-new">
      <div className="container">
        <div className="row g-5">
          {/* Brand Section */}
          <div className="col-lg-5">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="footer-logo-letter">P</span>
                <span className="footer-logo-text">PluginForgeHQ</span>
              </div>
              <p className="footer-description">
                Your trusted source for reliable, effective website plugins. We handpick and test every plugin to help you build better websites.
              </p>
              <a href="mailto:hello@pluginforgehq.store" className="footer-email">
                <Mail size={18} />
                hello@pluginforgehq.store
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links-new">
              <li><Link href="/plugins">Browse Plugins</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/blog">Resources</Link></li>
              <li><Link href="/contact">Contact & Support</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-4 col-md-6">
            <h5 className="footer-heading">Support</h5>
            <ul className="footer-links-new">
              <li><Link href="/contact">Get Help</Link></li>
              <li><Link href="/contact">Suggest a Plugin</Link></li>
              <li><Link href="#">Documentation</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom-new">
          <p className="footer-copyright">
            © {currentYear} PluginForgeHQ. Curated quality you can trust.
          </p>
        </div>
      </div>
    </footer>
  )
}