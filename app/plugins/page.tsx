'use client'

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Search } from 'lucide-react'
import { useState } from 'react'

// This would normally come from your data file or API
const plugins = [
  {
    id: 1,
    name: 'SpeedBoost Pro',
    category: 'Performance',
    description: 'Make your website lightning fast',
    price: 49,
    priceDetails: 'Single site license included',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
    slug: 'speedboost-pro'
  },
  {
    id: 2,
    name: 'SEO Master Suite',
    category: 'SEO & Marketing',
    description: 'Get found on Google without the guesswork',
    price: 39,
    priceDetails: 'Lifetime updates on single site',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    slug: 'seo-master-suite'
  },
  {
    id: 3,
    name: 'Security Shield Plus',
    category: 'Security',
    description: 'Sleep soundly knowing your site is protected',
    price: 59,
    priceDetails: 'Annual license with priority support',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    slug: 'security-shield-plus'
  },
  {
    id: 4,
    name: 'Analytics Pro',
    category: 'Analytics',
    description: 'Understand your visitors, grow your business',
    price: 29,
    priceDetails: 'Monthly subscription, cancel anytime',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    slug: 'analytics-pro'
  },
  {
    id: 5,
    name: 'Backup Guardian',
    category: 'Backup & Recovery',
    description: 'Never lose your hard work again',
    price: 35,
    priceDetails: 'Single site, unlimited backups',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop',
    slug: 'backup-guardian'
  }
]

const categories = [
  'All Plugins',
  'Performance',
  'SEO & Marketing',
  'Security',
  'Analytics',
  'Backup & Recovery'
]

export default function PluginsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Plugins')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPlugins = plugins.filter(plugin => {
    const matchesCategory = selectedCategory === 'All Plugins' || plugin.category === selectedCategory
    const matchesSearch = plugin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         plugin.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      {/* Hero Section */}
      <section className="plugins-hero-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto text-center">
              <h1 className="plugins-hero-title">Premium Website Plugins</h1>
              <p className="plugins-hero-subtitle">
                Every plugin is handpicked, tested, and ready to solve real problems. Find the perfect<br />
                tool for your website.
              </p>

              {/* Search Bar */}
              <div className="plugins-search-wrapper">
                <div className="plugins-search-container">
                  <Search className="plugins-search-icon" size={20} />
                  <input
                    type="text"
                    className="plugins-search-input"
                    placeholder="Search plugins by name or feature..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="plugins-filter-section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="plugins-category-filter">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`category-filter-btn ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plugins Grid */}
      <section className="section">
        <div className="container">
          <div className="row mb-4">
            <div className="col-12">
              <p className="plugins-count">Showing {filteredPlugins.length} plugins</p>
            </div>
          </div>

          <div className="row g-4">
            {filteredPlugins.map((plugin) => (
              <div key={plugin.id} className="col-lg-4 col-md-6">
                <div className="plugins-card">
                  <div className="plugins-image-wrapper">
                    <img 
                      src={plugin.image} 
                      alt={plugin.name}
                      className="plugins-image"
                    />
                  </div>
                  <div className="plugins-content">
                    <span className="plugins-category-badge">{plugin.category}</span>
                    <h3 className="plugins-title">{plugin.name}</h3>
                    <p className="plugins-description">{plugin.description}</p>
                    
                    <div className="plugins-footer">
                      <div>
                        <div className="plugins-price">${plugin.price}</div>
                        <p className="plugins-price-details">{plugin.priceDetails}</p>
                      </div>
                    </div>

                    <Link href={`/plugins/${plugin.slug}`} className="btn btn-primary-blue w-100">
                      View Details
                      <ArrowRight className="ml-1" size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="plugins-cta-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="plugins-cta-title">Don't See What You Need?</h2>
              <p className="plugins-cta-description">
                We're always looking to expand our collection. Tell us what plugin would make your life easier.
              </p>
              <Link href="/contact" className="btn btn-dark btn-lg">
                Suggest a Plugin
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}