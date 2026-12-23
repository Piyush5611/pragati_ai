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
