export interface Plugin {
  id: number
  name: string
  slug: string
  category: string
  price: number
  rating: number
  downloads: string
  image: string
  shortDescription: string
  longDescription: string
  features: string[]
  version: string
  lastUpdated: string
}

export interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  author: string
  date: string
  category: string
  readTime: string
}

export const plugins: Plugin[] = [
  {
    id: 1,
    name: 'SEO Master Pro',
    slug: 'seo-master-pro',
    category: 'SEO',
    price: 49,
    rating: 4.9,
    downloads: '50K+',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    shortDescription: 'Complete SEO solution for WordPress with advanced features and real-time analysis.',
    longDescription: 'SEO Master Pro is the ultimate WordPress SEO plugin that helps you optimize your website for search engines. With advanced features like real-time content analysis, XML sitemaps, schema markup, and social media integration, you can take your SEO game to the next level.',
    features: [
      'Real-time SEO analysis',
      'XML Sitemap generation',
      'Schema markup support',
      'Social media integration',
      'Advanced keyword optimization',
      'Content readability analysis',
      'Meta tags management',
      'Google Analytics integration'
    ],
    version: '2.5.0',
    lastUpdated: '2024-11-10'
  },
  {
    id: 2,
    name: 'E-Commerce Booster',
    slug: 'ecommerce-booster',
    category: 'E-Commerce',
    price: 79,
    rating: 4.8,
    downloads: '35K+',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    shortDescription: 'Supercharge your WooCommerce store with advanced marketing and conversion tools.',
    longDescription: 'E-Commerce Booster is designed to maximize your WooCommerce store performance. Features include abandoned cart recovery, upsell recommendations, dynamic pricing, and advanced analytics to boost your sales.',
    features: [
      'Abandoned cart recovery',
      'Smart product recommendations',
      'Dynamic pricing rules',
      'Advanced analytics dashboard',
      'Email marketing integration',
      'Social proof notifications',
      'Countdown timers',
      'One-click upsells'
    ],
    version: '3.2.1',
    lastUpdated: '2024-11-08'
  },
  {
    id: 3,
    name: 'Security Guardian',
    slug: 'security-guardian',
    category: 'Security',
    price: 39,
    rating: 5.0,
    downloads: '75K+',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    shortDescription: 'Comprehensive WordPress security plugin with firewall, malware scanning, and more.',
    longDescription: 'Security Guardian provides enterprise-level security for your WordPress website. Protect your site from hackers, malware, and vulnerabilities with real-time threat detection and automatic security updates.',
    features: [
      'Real-time malware scanning',
      'Web application firewall',
      'Brute force protection',
      'Two-factor authentication',
      'Security activity log',
      'File integrity monitoring',
      'Database security',
      'Automated backups'
    ],
    version: '4.1.0',
    lastUpdated: '2024-11-12'
  },
  {
    id: 4,
    name: 'Speed Optimizer',
    slug: 'speed-optimizer',
    category: 'Performance',
    price: 45,
    rating: 4.7,
    downloads: '60K+',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    shortDescription: 'Make your WordPress site lightning fast with advanced caching and optimization.',
    longDescription: 'Speed Optimizer turbocharges your WordPress website with advanced caching, image optimization, lazy loading, and minification. Achieve perfect Google PageSpeed scores effortlessly.',
    features: [
      'Page caching',
      'Image optimization',
      'Lazy loading',
      'CSS/JS minification',
      'Database optimization',
      'CDN integration',
      'GZIP compression',
      'Browser caching'
    ],
    version: '1.8.3',
    lastUpdated: '2024-11-11'
  },
  {
    id: 5,
    name: 'Form Builder Pro',
    slug: 'form-builder-pro',
    category: 'Forms',
    price: 35,
    rating: 4.9,
    downloads: '45K+',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop',
    shortDescription: 'Create beautiful, responsive forms with drag-and-drop interface and powerful features.',
    longDescription: 'Form Builder Pro is the most user-friendly WordPress form plugin. Create contact forms, surveys, payment forms, and more with an intuitive drag-and-drop builder.',
    features: [
      'Drag-and-drop builder',
      'Conditional logic',
      'Payment integration',
      'File uploads',
      'Email notifications',
      'Multi-page forms',
      'Form analytics',
      'Spam protection'
    ],
    version: '2.3.0',
    lastUpdated: '2024-11-09'
  },
  {
    id: 6,
    name: 'Backup Master',
    slug: 'backup-master',
    category: 'Backup',
    price: 29,
    rating: 4.8,
    downloads: '55K+',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
    shortDescription: 'Automated backup solution with cloud storage and one-click restore.',
    longDescription: 'Never lose your WordPress data again. Backup Master provides automated backups to multiple cloud storage providers with easy one-click restore functionality.',
    features: [
      'Automated backups',
      'Cloud storage support',
      'One-click restore',
      'Scheduled backups',
      'Database backups',
      'Email notifications',
      'Incremental backups',
      'Migration tools'
    ],
    version: '3.0.2',
    lastUpdated: '2024-11-07'
  }
]

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: '10 Essential WordPress Plugins Every Website Needs in 2024',
    slug: '10-essential-wordpress-plugins-2024',
    excerpt: 'Discover the must-have WordPress plugins that will take your website to the next level. From SEO to security, we cover everything you need.',
    content: 'Full blog post content here...',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop',
    author: 'Sarah Johnson',
    date: '2024-11-10',
    category: 'WordPress Tips',
    readTime: '8 min read'
  },
  {
    id: 2,
    title: 'How to Optimize Your WordPress Site for Maximum Speed',
    slug: 'optimize-wordpress-speed',
    excerpt: 'Learn proven techniques to make your WordPress website load faster and improve user experience. Speed matters for SEO and conversions.',
    content: 'Full blog post content here...',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    author: 'Mike Chen',
    date: '2024-11-08',
    category: 'Performance',
    readTime: '10 min read'
  },
  {
    id: 3,
    title: 'WordPress Security Best Practices: Complete Guide',
    slug: 'wordpress-security-best-practices',
    excerpt: 'Protect your WordPress website from hackers and malware with these essential security best practices and tools.',
    content: 'Full blog post content here...',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
    author: 'Emily Rodriguez',
    date: '2024-11-05',
    category: 'Security',
    readTime: '12 min read'
  },
  {
    id: 4,
    title: 'Boost Your E-Commerce Sales with These WooCommerce Tips',
    slug: 'boost-ecommerce-sales-woocommerce',
    excerpt: 'Take your WooCommerce store to the next level with these proven strategies for increasing conversions and revenue.',
    content: 'Full blog post content here...',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    author: 'David Park',
    date: '2024-11-03',
    category: 'E-Commerce',
    readTime: '9 min read'
  },
  {
    id: 5,
    title: 'SEO for WordPress: Complete Beginner\'s Guide',
    slug: 'seo-wordpress-beginners-guide',
    excerpt: 'Master WordPress SEO with this comprehensive guide. Learn how to rank higher in search engines and drive more organic traffic.',
    content: 'Full blog post content here...',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=600&fit=crop',
    author: 'Lisa Anderson',
    date: '2024-11-01',
    category: 'SEO',
    readTime: '15 min read'
  },
  {
    id: 6,
    title: 'Creating Engaging Contact Forms: Tips and Tricks',
    slug: 'creating-engaging-contact-forms',
    excerpt: 'Learn how to design contact forms that convert. Best practices for form design, user experience, and conversion optimization.',
    content: 'Full blog post content here...',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop',
    author: 'Tom Williams',
    date: '2024-10-28',
    category: 'Design',
    readTime: '7 min read'
  }
]