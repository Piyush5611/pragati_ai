'use client';

import React from 'react';
import Link from 'next/link';
import { Fredoka } from 'next/font/google';
import { Logo } from '../ui/Logo';

const fredoka = Fredoka({ subsets: ['latin'], weight: ['600'] });

const footerSections = [
  {
    title: 'PLATFORM',
    links: [
      { label: 'WhatsApp Business API', to: '/features#whatsapp-api' },
      { label: 'Broadcast Campaigns', to: '/features#campaigns' },
      { label: 'AI Chatbot', to: '/features#chatbot' },
      { label: 'AI Agent', to: '/features#automation' },
      { label: 'Smart Lead Detection', to: '/features#contacts' },
      { label: 'Analytics & Reporting', to: '/features#analytics' },
    ],
  },
  {
    title: 'SOLUTIONS',
    links: [
      { label: 'E-commerce & D2C', to: '/solutions#ecommerce' },
      { label: 'Real Estate', to: '/solutions#real-estate' },
      { label: 'Education', to: '/solutions#education' },
      { label: 'Healthcare', to: '/solutions#healthcare' },
      { label: 'Marketing Agencies', to: '/solutions#agencies' },
      { label: 'Restaurants & Cafes', to: '/solutions#restaurants' },
      { label: 'Automobile', to: '/solutions#automobile' },
    ],
  },
  {
    title: 'COMPANY',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Pricing', to: '/pricing' },
    ],
  },
  {
    title: 'RESOURCES',
    links: [
      { label: 'Blog', to: '/about' },
      { label: 'FAQs', to: '/#faq' },
      { label: 'Help Center', to: '/contact' },
    ],
  },
  {
    title: 'LEGAL',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms-and-conditions' },
      { label: 'Refund Policy', to: '/terms-and-conditions#plans-billing-rates' },
    ],
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          {/* Brand column */}
          <div className="site-footer-brand">
            <Link href="/" aria-label="Pragati AI Home">
              <Logo variant="light" />
            </Link>
            <p className="site-footer-tagline">
              WhatsApp Business Messaging &amp; Automation Platform. Connect with customers,
              automate conversations and grow your business with smarter WhatsApp communication.
            </p>
            <div className="site-footer-socials">
              <a
                href="#social-placeholder"
                onClick={(e) => e.preventDefault()}
                aria-label="LinkedIn"
                className="site-footer-social-link"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#social-placeholder"
                onClick={(e) => e.preventDefault()}
                aria-label="X (Twitter)"
                className="site-footer-social-link"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#social-placeholder"
                onClick={(e) => e.preventDefault()}
                aria-label="YouTube"
                className="site-footer-social-link"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="site-footer-links-grid">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="site-footer-heading">
                  {section.title}
                </h3>
                <ul className="site-footer-list">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.to}
                        className="site-footer-link"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="site-footer-bottom">
          <p>© {new Date().getFullYear()} Pragati AI. All rights reserved.</p>
          <p>WhatsApp Business Messaging &amp; Automation Platform.</p>
        </div>
      </div>

      {/* Giant Watermark Wordmark */}
      <div className="site-footer-watermark-wrap">
        <div className={`${fredoka.className} site-footer-watermark`}>
          pragati ai
        </div>
      </div>
    </footer>
  );
};
