'use client'

import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Clock, Tag } from 'lucide-react'
import { useState } from 'react'

// Blog posts data
const blogPosts = [
  {
    id: 1,
    title: '5 Signs Your Website Needs a Speed Optimization Plugin',
    excerpt: 'Is your site driving visitors away before they even see your content? Learn the warning signs that mean it\'s time to optimize.',
    category: 'Performance',
    readTime: '5 min read',
    date: 'March 15, 2024',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
    slug: 'speed-optimization-plugin'
  },
  {
    id: 2,
    title: 'SEO Basics Every Website Owner Should Know',
    excerpt: 'Getting found on Google doesn\'t have to be complicated. Start with these fundamental SEO principles that actually work.',
    category: 'SEO',
    readTime: '7 min read',
    date: 'March 12, 2024',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    slug: 'seo-basics'
  },
  {
    id: 3,
    title: 'Why Your Website Security Matters More Than You Think',
    excerpt: 'Think your small site isn\'t a target? Think again. Here\'s what you need to know about protecting your online presence.',
    category: 'Security',
    readTime: '6 min read',
    date: 'March 10, 2024',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop',
    slug: 'website-security'
  },
  {
    id: 4,
    title: 'Understanding Your Analytics: What Actually Matters',
    excerpt: 'Drowning in data? Learn which metrics to focus on and how to turn insights into action.',
    category: 'Analytics',
    readTime: '8 min read',
    date: 'March 5, 2024',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    slug: 'analytics-guide'
  },
  {
    id: 5,
    title: 'The Backup Strategy That Saved My Website',
    excerpt: 'A real story about disaster recovery and why you can\'t afford to skip backups.',
    category: 'Backup',
    readTime: '4 min read',
    date: 'March 1, 2024',
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&h=400&fit=crop',
    slug: 'backup-strategy'
  },
  {
    id: 6,
    title: 'How to Choose the Right Plugin for Your Needs',
    excerpt: 'Not all plugins are created equal. Here\'s a practical guide to evaluating quality and finding what works.',
    category: 'Guides',
    readTime: '6 min read',
    date: 'February 28, 2024',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop',
    slug: 'choose-right-plugin'
  }
]

const categories = ['All', 'Performance', 'SEO', 'Security', 'Analytics', 'Backup', 'Guides']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredPosts = selectedCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  return (
    <>
      {/* Hero Section */}
      <section className="blog-hero-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto text-center">
              <h1 className="blog-hero-title">Resources & Insights</h1>
              <p className="blog-hero-subtitle">
                Practical advice for building better websites. No fluff, just actionable tips you can use today.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="blog-filter-section">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="blog-category-filter">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={`blog-category-btn ${selectedCategory === category ? 'active' : ''}`}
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

      {/* Blog Grid */}
      <section className="section">
        <div className="container">
          <div className="row g-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="col-lg-4 col-md-6">
                <article className="blog-card">
                  <div className="blog-card-image-wrapper">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="blog-card-image"
                    />
                  </div>
                  <div className="blog-card-content">
                    <div className="blog-card-meta">
                      <span className="blog-card-category">
                        <Tag size={14} />
                        {post.category}
                      </span>
                      <span className="blog-card-read-time">
                        <Clock size={14} />
                        {post.readTime}
                      </span>
                    </div>
                    
                    <h3 className="blog-card-title">
                      <Link href={`/blog/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>
                    
                    <p className="blog-card-excerpt">{post.excerpt}</p>
                    
                    <div className="blog-card-footer">
                      <span className="blog-card-date">{post.date}</span>
                      <Link href={`/blog/${post.slug}`} className="blog-card-link">
                        Read More
                        <ArrowRight size={16} className="ml-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="blog-newsletter-section">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <div className="blog-newsletter-card">
                <h2 className="blog-newsletter-title">Want More Tips Like These?</h2>
                <p className="blog-newsletter-description">
                  Get fresh insights and plugin recommendations delivered to your inbox. No spam, ever.
                </p>
                <form className="blog-newsletter-form">
                  <input
                    type="email"
                    className="blog-newsletter-input"
                    placeholder="your@email.com"
                    required
                  />
                  <button type="submit" className="btn btn-dark">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 mx-auto text-center">
              <h2 className="blog-cta-title">Ready to Improve Your Website?</h2>
              <p className="blog-cta-description">
                Browse our curated collection of premium website plugins.
              </p>
              <Link href="/plugins" className="btn btn-primary-blue btn-lg">
                View All Plugins
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}