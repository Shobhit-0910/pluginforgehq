import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'PluginForgeHQ - Premium WordPress Plugins',
    template: '%s | PluginForgeHQ'
  },
  description: 'Discover premium WordPress plugins to supercharge your website. Quality plugins for e-commerce, SEO, security, and more.',
  keywords: ['wordpress plugins', 'premium plugins', 'wordpress extensions', 'website tools'],
  authors: [{ name: 'PluginForgeHQ' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://pluginforgehq.store',
    siteName: 'PluginForgeHQ',
    title: 'PluginForgeHQ - Premium WordPress Plugins',
    description: 'Discover premium WordPress plugins to supercharge your website.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PluginForgeHQ - Premium WordPress Plugins',
    description: 'Discover premium WordPress plugins to supercharge your website.',
  },
  robots: {
    index: true,
    follow: true,
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link 
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" 
          rel="stylesheet" 
          integrity="sha384-T3c6CoIi6uLrA9TneNEoa7RxnatzjcDSCmG1MXxSR1GAsXEV/Dwwykc2MPK8M2HN" 
          crossOrigin="anonymous"
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
        
        <Script 
          src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" 
          integrity="sha384-C6RzsynM9kWDrMNeT87bh95OGNyZPhcTNXj1NW7RuBCsyN/o0jlpcV8Qyq46cDfL" 
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
