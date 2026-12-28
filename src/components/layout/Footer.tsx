'use client';

import React from 'react';
import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { Logo } from '../ui/Logo';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['800'] });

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
                href="https://www.instagram.com/pragati.ai1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="site-footer-social-link"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/pragati-ai1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="site-footer-social-link"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/people/Pragati-AI/61598116862565/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="site-footer-social-link"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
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
        <div className={`${jakarta.className} site-footer-watermark`}>
          pragati ai
        </div>
      </div>
    </footer>
  );
};
