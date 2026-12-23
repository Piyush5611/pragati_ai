'use client';

import React from 'react';
import Link from 'next/link';
import { Fredoka } from 'next/font/google';
import { Logo } from '../ui/Logo';

const fredoka = Fredoka({ subsets: ['latin'], weight: ['600'] });

const footerSections = [
  {
    title: 'Platform',
    links: [
      { label: 'WhatsApp Campaigns', to: '/features#campaigns' },
      { label: 'AI Chatbot', to: '/features#chatbot' },
      { label: 'Automation', to: '/features#automation' },
      { label: 'Contact Management', to: '/features#contacts' },
      { label: 'Analytics', to: '/features#analytics' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'E-commerce', to: '/solutions#ecommerce' },
      { label: 'Real Estate', to: '/solutions#real-estate' },
      { label: 'Education', to: '/solutions#education' },
      { label: 'Healthcare', to: '/solutions#healthcare' },
      { label: 'Agencies', to: '/solutions#agencies' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Contact Us', to: '/contact' },
      { label: 'Pricing', to: '/pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', to: '/about' },
      { label: 'FAQs', to: '/#faq' },
      { label: 'Help Center', to: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', to: '/privacy-policy' },
      { label: 'Terms & Conditions', to: '/terms-and-conditions' },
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
              AI-Powered WhatsApp Marketing & Automation Platform. Every Conversation. An Opportunity to Grow.
            </p>
            <div className="site-footer-socials">
              {['LinkedIn', 'X / Twitter', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#social-placeholder"
                  onClick={(e) => e.preventDefault()}
                  aria-label={`${social} (placeholder link)`}
                  className="site-footer-social-link"
                >
                  {social}
                </a>
              ))}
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
          <p>WhatsApp Marketing & AI Customer Communication Platform</p>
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
