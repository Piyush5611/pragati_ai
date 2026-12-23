'use client';

import React from 'react';
import Link from 'next/link';
import { Fredoka } from 'next/font/google';
import { Linkedin, Youtube } from 'lucide-react';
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
                <Linkedin className="h-4 w-4" />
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
                <Youtube className="h-4 w-4" />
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
