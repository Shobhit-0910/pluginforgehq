'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  const isActive = (path: string) => {
    return pathname === path ? 'active' : ''
  }

  return (
    <header className="header-new">
      <nav className="navbar-new">
        <div className="container">
          <div className="navbar-container">
            {/* Logo */}
            <Link href="/" className="navbar-brand-new">
              <div className="navbar-logo">
                <span className="navbar-logo-letter">P</span>
              </div>
              <span className="navbar-logo-text">PluginForgeHQ</span>
            </Link>
            
            {/* Desktop Navigation */}
            <div className="navbar-menu-desktop">
              <ul className="navbar-nav-new">
                <li>
                  <Link href="/" className={`nav-link-new ${isActive('/')}`}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/plugins" className={`nav-link-new ${isActive('/plugins')}`}>
                    Plugins
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className={`nav-link-new ${isActive('/blog')}`}>
                    Resources
                  </Link>
                </li>
                <li>
                  <Link href="/about" className={`nav-link-new ${isActive('/about')}`}>
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className={`nav-link-new ${isActive('/contact')}`}>
                    Contact
                  </Link>
                </li>
              </ul>
              
              <Link href="/contact" className="btn btn-primary-blue btn-sm navbar-cta">
                Let's Talk
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="navbar-menu-mobile">
              <ul className="navbar-nav-mobile">
                <li>
                  <Link 
                    href="/" 
                    className={`nav-link-mobile ${isActive('/')}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/plugins" 
                    className={`nav-link-mobile ${isActive('/plugins')}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Plugins
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/blog" 
                    className={`nav-link-mobile ${isActive('/blog')}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Resources
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/about" 
                    className={`nav-link-mobile ${isActive('/about')}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link 
                    href="/contact" 
                    className={`nav-link-mobile ${isActive('/contact')}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Contact
                  </Link>
                </li>
              </ul>
              
              <Link 
                href="/contact" 
                className="btn btn-primary-blue w-100 mt-3"
                onClick={() => setMobileMenuOpen(false)}
              >
                Let's Talk
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}