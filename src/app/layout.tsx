import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Script from 'next/script'
import Link from 'next/link'
import { RevealInit } from '@/components/reveal-init'
import { cormorantGaramond, outfit } from '@/lib/fonts'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const metadata: Metadata = {
  metadataBase: new URL('https://jwvpost619.org'),
  title: {
    default: 'Jewish War Veterans Post 619 | Supporting Our Heroes',
    template: '%s | JWV Post 619',
  },
  description:
    'Jewish War Veterans Post 619 supports veterans and their families through advocacy, volunteer service, and community programs in Sun Lakes and Chandler, Arizona.',
  keywords: [
    'JWV',
    'Jewish War Veterans',
    'Post 619',
    'veterans',
    'Arizona',
    'Sun Lakes',
    'Chandler',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
  icons: {
    icon: [{ url: `${basePath}/assets/images/jwv-emblem.jpg` }],
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${cormorantGaramond.variable}`}>
      <head>
        <link rel="icon" href={`${basePath}/assets/images/jwv-emblem.jpg`} />
        <link rel="stylesheet" href={`${basePath}/assets/css/styles.css`} />
      </head>
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <div className="site-shell">
          <span className="page-ornament top" aria-hidden="true" />
          <span className="page-ornament mid" aria-hidden="true" />

          <header className="site-header">
            <div className="container nav-inner">
              <Link className="brand" href="/" aria-label="JWV Post 619 home">
                <img
                  className="brand-mark"
                  src={`${basePath}/assets/images/jwv-emblem-192.webp`}
                  width={45}
                  height={45}
                  alt="Jewish War Veterans Post 619 emblem"
                />
                <div>
                  <h1>Jewish War Veterans Post 619</h1>
                  <p>Sun Lakes, Arizona</p>
                </div>
              </Link>
              <button
                className="nav-toggle"
                aria-expanded="false"
                aria-controls="site-nav"
                data-nav-toggle=""
              >
                Menu
              </button>
              <nav id="site-nav" className="nav-panel" data-nav-panel="">
                <div className="nav-links">
                  <Link className="nav-link" href="/">
                    Home
                  </Link>
                  <Link className="nav-link" href="/who-we-are/">
                    Who We Are
                  </Link>
                  <a
                    className="nav-link"
                    href="http://jwvusa-my.sharepoint.com/:x:/r/personal/mharrison_jwv_org/_layouts/15/doc.aspx?sourcedoc=%7b3306b438-2fed-44a7-8cb4-5d8ad7e30be2%7d&file=post%20619%20roster.xlsx&action=default&mobileredirect=true"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Resources
                  </a>
                  <Link className="nav-link" href="/contact/">
                    Contact
                  </Link>
                  <Link className="header-cta" href="/contact/#donate">
                    Donate
                  </Link>
                </div>
              </nav>
            </div>
          </header>

          {children}

          <footer className="site-footer">
            <div className="container footer-grid">
              <div>
                <h3>Jewish War Veterans Post 619</h3>
                <p>
                  Supporting veterans through service, advocacy, and community-building across Sun
                  Lakes and Chandler, Arizona.
                </p>
              </div>
              <div>
                <h3>Contact</h3>
                <p>
                  <strong>Phone:</strong> (702) 884-4175
                </p>
                <p>
                  <strong>Email:</strong> admin@jwvpost619.org
                </p>
                <p>
                  <strong>Mailing:</strong> P.O. Box 13113, Chandler, AZ 85246
                </p>
              </div>
              <div>
                <h3>Meeting Locations</h3>
                <p>
                  <strong>24218 S Oakwood Blvd</strong>
                  <br />
                  Sun Lakes, AZ 85248
                </p>
              </div>
            </div>
            <div className="container footer-bottom">
              <span>
                Jewish War Veterans of the USA is a 501(c)(4) nonprofit organization following rules
                for war veteran organizations as defined by IRC 170(c)(3).
              </span>
              <span>
                &copy; {new Date().getFullYear()} Jewish War Veterans Post 619, Sun Lakes, Arizona
              </span>
              <span>
                Supported by{' '}
                <a
                  href="https://freeforcharity.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'inherit', textDecoration: 'underline' }}
                >
                  Free For Charity
                </a>
                {' | '}
                <a
                  href="https://github.com/FreeForCharity/FFC-EX-jwvpost619.org#manage-this-site"
                  rel="noopener"
                  style={{ color: 'inherit', textDecoration: 'underline' }}
                >
                  Manage this site
                </a>
              </span>
            </div>
          </footer>
        </div>

        <RevealInit />
        <Script src={`${basePath}/assets/js/site.js`} strategy="lazyOnload" />
      </body>
    </html>
  )
}
